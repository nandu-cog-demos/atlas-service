#include "telemetry.h"

#include <stdio.h>
#include <string.h>

static int point_temperature(const TelemetryPoint *point)
{
    return point->temperature;
}

static int point_delta(const TelemetryPoint *point)
{
    return point->temperature - point->setpoint;
}

static size_t oldest_index(const TelemetryHistory *history)
{
    if (history->count < TELEMETRY_HISTORY) {
        return 0U;
    }
    return history->next;
}

static void update_watermarks(TelemetryHistory *history, int temperature)
{
    if (history->count == 0U || temperature > history->high_water) {
        history->high_water = temperature;
    }
    if (history->count == 0U || temperature < history->low_water) {
        history->low_water = temperature;
    }
}

void telemetry_init(TelemetryHistory *history)
{
    memset(history, 0, sizeof(*history));
}

void telemetry_record(TelemetryHistory *history, const UnitState *unit)
{
    TelemetryPoint *point;

    point = &history->points[history->next];
    point->sequence = unit->command_count;
    point->temperature = unit->current_temp;
    point->setpoint = unit->setpoint;
    point->defrosting = unit->defrosting;
    point->mode = unit->mode;
    update_watermarks(history, point->temperature);
    history->next = (history->next + 1U) % TELEMETRY_HISTORY;
    if (history->count < TELEMETRY_HISTORY) {
        history->count++;
    }
}

int telemetry_latest(const TelemetryHistory *history, TelemetryPoint *point)
{
    size_t index;

    if (history->count == 0U) {
        return 0;
    }
    if (history->next == 0U) {
        index = TELEMETRY_HISTORY - 1U;
    } else {
        index = history->next - 1U;
    }
    *point = history->points[index];
    return 1;
}

int telemetry_average(const TelemetryHistory *history)
{
    long total;
    size_t index;
    size_t start;

    if (history->count == 0U) {
        return 0;
    }
    total = 0L;
    start = oldest_index(history);
    for (index = 0U; index < history->count; index++) {
        size_t slot;

        slot = (start + index) % TELEMETRY_HISTORY;
        total += point_temperature(&history->points[slot]);
    }
    return (int)(total / (long)history->count);
}

int telemetry_alarm(const TelemetryHistory *history)
{
    TelemetryPoint point;

    if (!telemetry_latest(history, &point)) {
        return 0;
    }
    if (point.defrosting != 0) {
        return 2;
    }
    if (point_delta(&point) > 3 || point_delta(&point) < -3) {
        return 1;
    }
    return 0;
}

const char *telemetry_alarm_name(int alarm)
{
    if (alarm == 2) {
        return "defrost";
    }
    if (alarm == 1) {
        return "temperature";
    }
    return "none";
}

void telemetry_print(const TelemetryHistory *history)
{
    size_t index;
    size_t start;

    printf("telemetry count=%lu average=%d high=%d low=%d alarm=%s\n",
           (unsigned long)history->count,
           telemetry_average(history),
           history->high_water,
           history->low_water,
           telemetry_alarm_name(telemetry_alarm(history)));
    start = oldest_index(history);
    for (index = 0U; index < history->count; index++) {
        size_t slot;

        slot = (start + index) % TELEMETRY_HISTORY;
        printf("  point[%lu] sequence=%lu temperature=%d setpoint=%d mode=%s\n",
               (unsigned long)index,
               history->points[slot].sequence,
               history->points[slot].temperature,
               history->points[slot].setpoint,
               controller_mode_name(history->points[slot].mode));
    }
}
