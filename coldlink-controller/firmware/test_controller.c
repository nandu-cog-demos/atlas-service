#include "controller.h"
#include "diagnostics.h"
#include "telemetry.h"

#include <assert.h>
#include <stdio.h>
#include <string.h>

static ControllerIdentity operator_identity(void)
{
    ControllerIdentity identity;

    memset(&identity, 0, sizeof(identity));
    identity.role = CONTROLLER_ROLE_OPERATOR;
    strcpy(identity.site, "WEST");
    strcpy(identity.token, "OPS-WEST-2011");
    return identity;
}

static ControllerIdentity viewer_identity(void)
{
    ControllerIdentity identity;

    memset(&identity, 0, sizeof(identity));
    identity.role = CONTROLLER_ROLE_VIEWER;
    strcpy(identity.site, "WEST");
    strcpy(identity.token, "VIEW-WEST-2011");
    return identity;
}

static void test_init(void)
{
    UnitState unit;

    controller_init(&unit, "CL-WEST-01", "WEST", -18);
    assert(strcmp(unit.name, "CL-WEST-01") == 0);
    assert(unit.mode == CONTROLLER_MODE_RUN);
    assert(unit.defrosting == 0);
    assert(strcmp(controller_status_name(&unit), "Holding") == 0);
}

static void test_operator_frame(void)
{
    UnitState unit;
    ControllerIdentity identity;

    identity = operator_identity();
    controller_init(&unit, "CL-WEST-01", "WEST", -18);
    assert(controller_apply_frame(&unit, "SETP:-14|NOTE:service",
                                  strlen("SETP:-14|NOTE:service"), &identity) == 0);
    assert(unit.setpoint == -14);
    assert(strcmp(unit.note, "service") == 0);
}

static void test_viewer_denied(void)
{
    UnitState unit;
    ControllerIdentity identity;

    identity = viewer_identity();
    controller_init(&unit, "CL-WEST-01", "WEST", -18);
    assert(controller_apply_frame(&unit, "DEFR:1", 6U, &identity) != 0);
    assert(unit.defrosting == 0);
}

static void test_telemetry(void)
{
    UnitState unit;
    TelemetryHistory history;

    controller_init(&unit, "CL-WEST-01", "WEST", -18);
    telemetry_init(&history);
    telemetry_record(&history, &unit);
    assert(telemetry_latest(&history, &(TelemetryPoint){0}) == 1);
    assert(telemetry_average(&history) == -18);
    assert(telemetry_alarm(&history) == 0);
}

static void test_diagnostics(void)
{
    UnitState unit;
    DiagnosticState diagnostics;
    DiagnosticRecord record;
    TelemetryHistory history;

    controller_init(&unit, "CL-WEST-01", "WEST", -18);
    telemetry_init(&history);
    diagnostics_init(&diagnostics);
    diagnostics_boot(&diagnostics);
    telemetry_record(&history, &unit);
    diagnostics_alarm(&diagnostics, &history);
    diagnostics_frame(&diagnostics, 1);
    diagnostics_snapshot(&unit, &record);
    assert(record.setpoint == -18);
    assert(diagnostics_total(&diagnostics) == 2UL);
    assert(diagnostics_quality(&diagnostics) == 100);
}

int main(void)
{
    test_init();
    test_operator_frame();
    test_viewer_denied();
    test_telemetry();
    test_diagnostics();
    puts("controller tests passed");
    return 0;
}
