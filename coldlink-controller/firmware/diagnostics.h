#ifndef COLDLINK_DIAGNOSTICS_H
#define COLDLINK_DIAGNOSTICS_H

#include <stddef.h>

#include "controller.h"
#include "telemetry.h"

#define DIAGNOSTIC_LABEL_SIZE 24
#define DIAGNOSTIC_RECORDS 8

typedef struct {
    unsigned long boot_count;
    unsigned long frame_count;
    unsigned long rejected_count;
    unsigned long alarm_count;
    int last_alarm;
    char last_label[DIAGNOSTIC_LABEL_SIZE];
} DiagnosticState;

typedef struct {
    char unit_name[CONTROLLER_NAME_SIZE];
    char site[CONTROLLER_SITE_SIZE];
    int setpoint;
    int temperature;
    int defrosting;
    int mode;
    unsigned long commands;
} DiagnosticRecord;

void diagnostics_init(DiagnosticState *state);
void diagnostics_boot(DiagnosticState *state);
void diagnostics_frame(DiagnosticState *state, int accepted);
void diagnostics_alarm(DiagnosticState *state, const TelemetryHistory *history);
void diagnostics_label(DiagnosticState *state, const char *label);
void diagnostics_snapshot(const UnitState *unit, DiagnosticRecord *record);
void diagnostics_print(const DiagnosticState *state);
void diagnostics_print_record(const DiagnosticRecord *record);
void diagnostics_print_header(const UnitState *unit);
int diagnostics_mode_code(const UnitState *unit);
int diagnostics_temperature_delta(const UnitState *unit);
unsigned long diagnostics_command_rate(const DiagnosticState *state,
                                       unsigned long elapsed);
int diagnostics_requires_service(const DiagnosticState *state);
void diagnostics_mark_service(DiagnosticState *state, const char *label);
void diagnostics_copy_snapshot(const DiagnosticRecord *source,
                               DiagnosticRecord *destination);
int diagnostics_same_site(const DiagnosticRecord *left,
                          const DiagnosticRecord *right);
int diagnostics_same_unit(const DiagnosticRecord *left,
                          const DiagnosticRecord *right);
int diagnostics_is_stale(const DiagnosticState *state, unsigned long now);
int diagnostics_quality(const DiagnosticState *state);
const char *diagnostics_alarm_text(int alarm);
unsigned long diagnostics_total(const DiagnosticState *state);
void diagnostics_reset(DiagnosticState *state);

#endif
