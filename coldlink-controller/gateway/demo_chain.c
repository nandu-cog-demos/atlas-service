#include "gateway.h"

#include <stdio.h>
#include <string.h>

static void set_wire_length(char *wire)
{
    char *length_field;
    char digits[5];
    size_t length;

    length = strlen(wire);
    length_field = strstr(wire, "LEN=");
    if (length_field == NULL) {
        return;
    }
    snprintf(digits, sizeof(digits), "%04lu", (unsigned long)length);
    memcpy(length_field + 4, digits, 4U);
}

static int all_defrosting(const Gateway *gateway)
{
    size_t index;

    for (index = 0U; index < gateway_unit_count(gateway); index++) {
        const UnitState *unit = gateway_unit(gateway, index);

        if (unit == NULL || unit->defrosting == 0) {
            return 0;
        }
    }
    return 1;
}

int main(void)
{
    Gateway gateway;
    char wire[256];
    const char *payload;
    int result;

    gateway_init(&gateway, "WEST");
    payload = "MODE:MAINT|DEFR:1";
    snprintf(wire, sizeof(wire),
             "TOKEN=VIEW-WEST-2011;SITE=WEST;BCAST=1;LEN=0000;DATA=%s",
             payload);
    set_wire_length(wire);

    puts("before crafted frame:");
    gateway_print_units(&gateway);
    printf("crafted input: %s\n", wire);
    result = gateway_receive_line(&gateway, wire);
    printf("gateway result: %d\n", result);
    puts("after crafted frame:");
    gateway_print_units(&gateway);
    printf("all units defrosting: %s\n", all_defrosting(&gateway) ? "yes" : "no");
    return result == 0 && all_defrosting(&gateway) ? 0 : 1;
}
