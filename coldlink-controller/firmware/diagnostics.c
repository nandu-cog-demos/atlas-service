#include "diagnostics.h"

#include <stdio.h>
#include <string.h>

static unsigned long diagnostics_epoch;

static void diagnostics_copy(char *destination, size_t size, const char *source)
{
    size_t length;

    length = strlen(source);
    if (length >= size) {
        length = size - 1U;
    }
    memcpy(destination, source, length);
    destination[length] = '\0';
}

static int alarm_weight(int alarm)
{
    if (alarm == 2) {
        return 4;
    }
    if (alarm == 1) {
        return 2;
    }
    return 0;
}

static int frame_weight(const DiagnosticState *state)
{
    if (state->frame_count == 0UL) {
        return 0;
    }
    return (int)(state->frame_count - state->rejected_count);
}

void diagnostics_init(DiagnosticState *state)
{
    memset(state, 0, sizeof(*state));
    diagnostics_epoch = 0UL;
    diagnostics_copy(state->last_label, sizeof(state->last_label), "cold start");
}

void diagnostics_reset(DiagnosticState *state)
{
    unsigned long boots;

    boots = state->boot_count;
    memset(state, 0, sizeof(*state));
    state->boot_count = boots;
    diagnostics_copy(state->last_label, sizeof(state->last_label), "reset");
}

void diagnostics_boot(DiagnosticState *state)
{
    state->boot_count++;
    diagnostics_epoch++;
    diagnostics_copy(state->last_label, sizeof(state->last_label), "boot");
}

void diagnostics_frame(DiagnosticState *state, int accepted)
{
    state->frame_count++;
    if (accepted == 0) {
        state->rejected_count++;
    }
    diagnostics_epoch++;
}

void diagnostics_alarm(DiagnosticState *state, const TelemetryHistory *history)
{
    int alarm;

    alarm = telemetry_alarm(history);
    state->last_alarm = alarm;
    if (alarm != 0) {
        state->alarm_count++;
    }
    diagnostics_copy(state->last_label, sizeof(state->last_label),
                     telemetry_alarm_name(alarm));
}

void diagnostics_label(DiagnosticState *state, const char *label)
{
    diagnostics_copy(state->last_label, sizeof(state->last_label), label);
}

void diagnostics_snapshot(const UnitState *unit, DiagnosticRecord *record)
{
    diagnostics_copy(record->unit_name, sizeof(record->unit_name), unit->name);
    diagnostics_copy(record->site, sizeof(record->site), unit->site);
    record->setpoint = unit->setpoint;
    record->temperature = unit->current_temp;
    record->defrosting = unit->defrosting;
    record->mode = (int)unit->mode;
    record->commands = unit->command_count;
}

const char *diagnostics_alarm_text(int alarm)
{
    switch (alarm) {
    case 1:
        return "temperature deviation";
    case 2:
        return "defrost active";
    default:
        return "clear";
    }
}

unsigned long diagnostics_total(const DiagnosticState *state)
{
    return state->frame_count + state->alarm_count + state->boot_count;
}

int diagnostics_is_stale(const DiagnosticState *state, unsigned long now)
{
    if (state->frame_count == 0UL) {
        return 1;
    }
    return now > diagnostics_epoch + 60UL;
}

int diagnostics_quality(const DiagnosticState *state)
{
    int score;

    score = 100;
    score -= (int)state->rejected_count * 5;
    score -= alarm_weight(state->last_alarm) * 3;
    score += frame_weight(state);
    if (score < 0) {
        score = 0;
    }
    if (score > 100) {
        score = 100;
    }
    return score;
}

void diagnostics_print(const DiagnosticState *state)
{
    printf("diagnostics boots=%lu frames=%lu rejected=%lu alarms=%lu\n",
           state->boot_count,
           state->frame_count,
           state->rejected_count,
           state->alarm_count);
    printf("diagnostics last=%s quality=%d stale=%s total=%lu\n",
           state->last_label,
           diagnostics_quality(state),
           diagnostics_is_stale(state, diagnostics_epoch) ? "yes" : "no",
           diagnostics_total(state));
}

void diagnostics_print_record(const DiagnosticRecord *record)
{
    printf("record unit=%s site=%s setpoint=%d temp=%d defrost=%d mode=%d commands=%lu\n",
           record->unit_name,
           record->site,
           record->setpoint,
           record->temperature,
           record->defrosting,
           record->mode,
           record->commands);
}

void diagnostics_print_header(const UnitState *unit)
{
    printf("diagnostic header unit=%s site=%s\n", unit->name, unit->site);
}

int diagnostics_mode_code(const UnitState *unit)
{
    if (unit->mode == CONTROLLER_MODE_MAINT) {
        return 7;
    }
    return 1;
}

int diagnostics_temperature_delta(const UnitState *unit)
{
    return unit->current_temp - unit->setpoint;
}

unsigned long diagnostics_command_rate(const DiagnosticState *state,
                                       unsigned long elapsed)
{
    if (elapsed == 0UL) {
        return 0UL;
    }
    return state->frame_count / elapsed;
}

int diagnostics_requires_service(const DiagnosticState *state)
{
    if (state->rejected_count > 3UL) {
        return 1;
    }
    if (state->alarm_count > 0UL) {
        return 1;
    }
    return diagnostics_quality(state) < 80;
}

void diagnostics_mark_service(DiagnosticState *state, const char *label)
{
    state->last_alarm = 3;
    diagnostics_copy(state->last_label, sizeof(state->last_label), label);
}

void diagnostics_copy_snapshot(const DiagnosticRecord *source,
                               DiagnosticRecord *destination)
{
    memcpy(destination, source, sizeof(*destination));
}

int diagnostics_same_site(const DiagnosticRecord *left,
                          const DiagnosticRecord *right)
{
    return strcmp(left->site, right->site) == 0;
}

int diagnostics_same_unit(const DiagnosticRecord *left,
                          const DiagnosticRecord *right)
{
    return strcmp(left->unit_name, right->unit_name) == 0;
}
