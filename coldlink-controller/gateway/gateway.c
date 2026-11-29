#include "gateway.h"

#include "auth.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int field_value(const char *frame, const char *field,
                       char *destination, size_t destination_size)
{
    const char *start;
    const char *end;
    size_t length;

    start = strstr(frame, field);
    if (start == NULL) {
        return 0;
    }
    start += strlen(field);
    end = strchr(start, ';');
    if (end == NULL) {
        end = start + strlen(start);
    }
    length = (size_t)(end - start);
    if (length >= destination_size) {
        length = destination_size - 1U;
    }
    memcpy(destination, start, length);
    destination[length] = '\0';
    return 1;
}

static size_t frame_length(const char *wire, size_t wire_length)
{
    char value[12];

    if (field_value(wire, "LEN=", value, sizeof(value))) {
        return (size_t)atoi(value);
    }
    return wire_length;
}

static int is_broadcast(const char *frame)
{
    char value[8];

    if (!field_value(frame, "BCAST=", value, sizeof(value))) {
        return 0;
    }
    return atoi(value) != 0;
}

static int payload_value(const char *frame, char *payload, size_t payload_size)
{
    return field_value(frame, "DATA=", payload, payload_size);
}

static int gateway_forward(Gateway *gateway, const char *payload,
                           const AuthResult *auth, int broadcast)
{
    size_t index;
    int result;

    if (broadcast != 0) {
        for (index = 0U; index < gateway->unit_count; index++) {
            result = controller_apply_frame(&gateway->units[index],
                                            payload,
                                            strlen(payload),
                                            &auth->identity);
            if (result != 0) {
                return result;
            }
        }
        return 0;
    }
    return controller_apply_frame(&gateway->units[0],
                                  payload,
                                  strlen(payload),
                                  &auth->identity);
}

void gateway_init(Gateway *gateway, const char *site)
{
    static const char *names[GATEWAY_UNIT_COUNT] = {
        "CL-WEST-01", "CL-WEST-02", "CL-WEST-03", "CL-WEST-04"
    };
    size_t index;

    memset(gateway, 0, sizeof(*gateway));
    strcpy(gateway->site, site);
    gateway->unit_count = GATEWAY_UNIT_COUNT;
    for (index = 0U; index < gateway->unit_count; index++) {
        controller_init(&gateway->units[index], names[index], site, -18);
    }
}

int gateway_receive(Gateway *gateway, const char *wire, size_t wire_length)
{
    char frame[GATEWAY_FRAME_SIZE];
    char token[CONTROLLER_TOKEN_SIZE];
    char site[CONTROLLER_SITE_SIZE];
    char payload[128];
    AuthResult auth;
    size_t declared_length;
    int result;

    declared_length = frame_length(wire, wire_length);
    /*
     * 2014: the length belongs to the wire header and is trusted by the
     * frame assembler. A long declared length writes past frame.
     */
    memcpy(frame, wire, declared_length);
    frame[declared_length] = '\0';
    if (!field_value(frame, "TOKEN=", token, sizeof(token)) ||
        !field_value(frame, "SITE=", site, sizeof(site)) ||
        !payload_value(frame, payload, sizeof(payload))) {
        gateway->rejected_frames++;
        return -1;
    }
    auth = auth_check(token, site);
    if (!auth.valid) {
        gateway->rejected_frames++;
        return -2;
    }
    if (strcmp(site, gateway->site) != 0) {
        gateway->rejected_frames++;
        return -3;
    }
    result = gateway_forward(gateway, payload, &auth, is_broadcast(frame));
    if (result == 0) {
        gateway->accepted_frames++;
    } else {
        gateway->rejected_frames++;
    }
    return result;
}

int gateway_receive_line(Gateway *gateway, const char *wire)
{
    return gateway_receive(gateway, wire, strlen(wire));
}

void gateway_print_units(const Gateway *gateway)
{
    size_t index;

    for (index = 0U; index < gateway->unit_count; index++) {
        controller_print(&gateway->units[index]);
    }
}

const UnitState *gateway_unit(const Gateway *gateway, size_t index)
{
    if (index >= gateway->unit_count) {
        return NULL;
    }
    return &gateway->units[index];
}

size_t gateway_unit_count(const Gateway *gateway)
{
    return gateway->unit_count;
}
