#ifndef COLDLINK_GATEWAY_H
#define COLDLINK_GATEWAY_H

#include <stddef.h>

#include "../firmware/controller.h"

#define GATEWAY_UNIT_COUNT 4
#define GATEWAY_FRAME_SIZE 96

typedef struct {
    char site[CONTROLLER_SITE_SIZE];
    UnitState units[GATEWAY_UNIT_COUNT];
    size_t unit_count;
    unsigned long accepted_frames;
    unsigned long rejected_frames;
} Gateway;

void gateway_init(Gateway *gateway, const char *site);
int gateway_receive(Gateway *gateway, const char *wire, size_t wire_length);
int gateway_receive_line(Gateway *gateway, const char *wire);
void gateway_print_units(const Gateway *gateway);
const UnitState *gateway_unit(const Gateway *gateway, size_t index);
size_t gateway_unit_count(const Gateway *gateway);

#endif
