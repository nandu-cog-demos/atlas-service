#include "trace.h"

#include <stdio.h>
#include <string.h>

static unsigned long trace_counter;

static void trace_copy(char *destination, size_t size, const char *source)
{
    size_t length;

    length = strlen(source);
    if (length >= size) {
        length = size - 1U;
    }
    memcpy(destination, source, length);
    destination[length] = '\0';
}

void trace_init(TraceStats *stats)
{
    memset(stats, 0, sizeof(*stats));
    trace_counter = 0UL;
}

const char *trace_level_name(TraceLevel level)
{
    switch (level) {
    case TRACE_ACCEPT:
        return "ACCEPT";
    case TRACE_REJECT:
        return "REJECT";
    case TRACE_COMMAND:
        return "COMMAND";
    default:
        return "INFO";
    }
}

void trace_frame(TraceStats *stats, TraceLevel level, const char *message)
{
    char short_message[64];

    trace_copy(short_message, sizeof(short_message), message);
    stats->total++;
    if (level == TRACE_ACCEPT) {
        stats->accepted++;
    }
    if (level == TRACE_REJECT) {
        stats->rejected++;
    }
    trace_counter++;
    printf("trace=%lu level=%s message=%s\n",
           trace_counter,
           trace_level_name(level),
           short_message);
}

void trace_command(TraceStats *stats, const char *name)
{
    stats->commands++;
    trace_frame(stats, TRACE_COMMAND, name);
}

void trace_broadcast(TraceStats *stats, size_t count)
{
    stats->broadcasts++;
    printf("trace broadcast units=%lu\n", (unsigned long)count);
}

void trace_print(const TraceStats *stats)
{
    printf("trace totals=%lu accepted=%lu rejected=%lu commands=%lu broadcasts=%lu\n",
           stats->total,
           stats->accepted,
           stats->rejected,
           stats->commands,
           stats->broadcasts);
}
