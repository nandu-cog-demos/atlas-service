#include "protocol.h"

#include <stdio.h>
#include <string.h>

static const ProtocolFieldRule field_rules[] = {
    {PROTOCOL_FIELD_TOKEN, "TOKEN=", 31U},
    {PROTOCOL_FIELD_SITE, "SITE=", 15U},
    {PROTOCOL_FIELD_BROADCAST, "BCAST=", 1U},
    {PROTOCOL_FIELD_LENGTH, "LEN=", 8U},
    {PROTOCOL_FIELD_DATA, "DATA=", 127U}
};

static size_t rule_count(void)
{
    return sizeof(field_rules) / sizeof(field_rules[0]);
}

unsigned long protocol_checksum(const char *value, size_t length)
{
    unsigned long checksum;
    size_t index;

    checksum = 5381UL;
    for (index = 0U; index < length; index++) {
        checksum = ((checksum << 5U) + checksum) ^
                   (unsigned long)(unsigned char)value[index];
    }
    return checksum;
}

int protocol_is_field(const char *value, ProtocolField field)
{
    size_t index;

    for (index = 0U; index < rule_count(); index++) {
        if (field_rules[index].field == field &&
            strncmp(value, field_rules[index].label,
                    strlen(field_rules[index].label)) == 0) {
            return 1;
        }
    }
    return 0;
}

const char *protocol_field_name(ProtocolField field)
{
    size_t index;

    for (index = 0U; index < rule_count(); index++) {
        if (field_rules[index].field == field) {
            return field_rules[index].label;
        }
    }
    return "UNKNOWN=";
}

size_t protocol_maximum(ProtocolField field)
{
    size_t index;

    for (index = 0U; index < rule_count(); index++) {
        if (field_rules[index].field == field) {
            return field_rules[index].maximum;
        }
    }
    return 0U;
}

int protocol_sequence_is_valid(const char *value)
{
    const char *cursor;

    if (value == NULL || *value == '\0') {
        return 0;
    }
    cursor = value;
    while (*cursor != '\0') {
        if (*cursor == '|') {
            if (cursor == value || cursor[1] == '\0') {
                return 0;
            }
        }
        cursor++;
    }
    return 1;
}

int protocol_is_command(const char *value)
{
    if (value == NULL) {
        return 0;
    }
    return strncmp(value, "MODE:", 5U) == 0 ||
           strncmp(value, "SETP:", 5U) == 0 ||
           strncmp(value, "DEFR:", 5U) == 0 ||
           strncmp(value, "NOTE:", 5U) == 0;
}

void protocol_print_rules(void)
{
    size_t index;

    for (index = 0U; index < rule_count(); index++) {
        printf("field=%s maximum=%lu\n",
               field_rules[index].label,
               (unsigned long)field_rules[index].maximum);
    }
}
