#ifndef COLDLINK_PROTOCOL_H
#define COLDLINK_PROTOCOL_H

#include <stddef.h>

typedef enum {
    PROTOCOL_FIELD_TOKEN = 1,
    PROTOCOL_FIELD_SITE = 2,
    PROTOCOL_FIELD_BROADCAST = 3,
    PROTOCOL_FIELD_LENGTH = 4,
    PROTOCOL_FIELD_DATA = 5
} ProtocolField;

typedef struct {
    ProtocolField field;
    const char *label;
    size_t maximum;
} ProtocolFieldRule;

unsigned long protocol_checksum(const char *value, size_t length);
int protocol_is_field(const char *value, ProtocolField field);
const char *protocol_field_name(ProtocolField field);
size_t protocol_maximum(ProtocolField field);
int protocol_sequence_is_valid(const char *value);
int protocol_is_command(const char *value);
void protocol_print_rules(void);

#endif
