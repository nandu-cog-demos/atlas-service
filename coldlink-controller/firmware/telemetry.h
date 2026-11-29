#ifndef COLDLINK_TELEMETRY_H
#define COLDLINK_TELEMETRY_H

#include <stddef.h>

#include "controller.h"

#define TELEMETRY_HISTORY 16

typedef struct {
    unsigned long sequence;
    int temperature;
    int setpoint;
    int defrosting;
    ControllerMode mode;
} TelemetryPoint;

typedef struct {
    TelemetryPoint points[TELEMETRY_HISTORY];
    size_t count;
    size_t next;
    int high_water;
    int low_water;
} TelemetryHistory;

void telemetry_init(TelemetryHistory *history);
void telemetry_record(TelemetryHistory *history, const UnitState *unit);
int telemetry_latest(const TelemetryHistory *history, TelemetryPoint *point);
int telemetry_average(const TelemetryHistory *history);
int telemetry_alarm(const TelemetryHistory *history);
void telemetry_print(const TelemetryHistory *history);
const char *telemetry_alarm_name(int alarm);

#endif
