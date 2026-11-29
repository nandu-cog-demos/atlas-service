#include "gateway.h"

#include <assert.h>
#include <stdio.h>
#include <string.h>

static void set_wire_length(char *wire)
{
    char *length_field;
    char digits[5];

    length_field = strstr(wire, "LEN=");
    assert(length_field != NULL);
    snprintf(digits, sizeof(digits), "%04lu", (unsigned long)strlen(wire));
    memcpy(length_field + 4, digits, 4U);
}

static void test_operator_can_set_own_site(void)
{
    Gateway gateway;
    char wire[192];
    const UnitState *unit;

    gateway_init(&gateway, "WEST");
    snprintf(wire, sizeof(wire),
             "TOKEN=OPS-WEST-2011;SITE=WEST;BCAST=0;LEN=0000;DATA=SETP:-15");
    set_wire_length(wire);
    assert(gateway_receive_line(&gateway, wire) == 0);
    unit = gateway_unit(&gateway, 0U);
    assert(unit != NULL);
    assert(unit->setpoint == -15);
}

static void test_viewer_setpoint_is_rejected_in_run_mode(void)
{
    Gateway gateway;
    char wire[192];
    const UnitState *unit;

    gateway_init(&gateway, "WEST");
    snprintf(wire, sizeof(wire),
             "TOKEN=VIEW-WEST-2011;SITE=WEST;BCAST=0;LEN=0000;DATA=SETP:-15");
    set_wire_length(wire);
    assert(gateway_receive_line(&gateway, wire) != 0);
    unit = gateway_unit(&gateway, 0U);
    assert(unit != NULL);
    assert(unit->setpoint == -18);
}

static void test_unknown_token_is_rejected(void)
{
    Gateway gateway;
    char wire[192];

    gateway_init(&gateway, "WEST");
    snprintf(wire, sizeof(wire),
             "TOKEN=UNKNOWN;SITE=WEST;BCAST=0;LEN=0000;DATA=SETP:-15");
    set_wire_length(wire);
    assert(gateway_receive_line(&gateway, wire) != 0);
}

static void test_broadcast_is_site_local(void)
{
    Gateway gateway;
    char wire[192];
    size_t index;

    gateway_init(&gateway, "WEST");
    snprintf(wire, sizeof(wire),
             "TOKEN=OPS-WEST-2011;SITE=WEST;BCAST=1;LEN=0000;DATA=SETP:-16");
    set_wire_length(wire);
    assert(gateway_receive_line(&gateway, wire) == 0);
    for (index = 0U; index < gateway_unit_count(&gateway); index++) {
        assert(gateway_unit(&gateway, index)->setpoint == -16);
    }
}

int main(void)
{
    test_operator_can_set_own_site();
    test_viewer_setpoint_is_rejected_in_run_mode();
    test_unknown_token_is_rejected();
    test_broadcast_is_site_local();
    puts("gateway tests passed");
    return 0;
}
