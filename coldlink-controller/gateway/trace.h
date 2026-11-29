#ifndef COLDLINK_TRACE_H
#define COLDLINK_TRACE_H

#include <stddef.h>

typedef enum {
    TRACE_INFO = 0,
    TRACE_ACCEPT = 1,
    TRACE_REJECT = 2,
    TRACE_COMMAND = 3
} TraceLevel;

typedef struct {
    unsigned long total;
    unsigned long accepted;
    unsigned long rejected;
    unsigned long commands;
    unsigned long broadcasts;
} TraceStats;

void trace_init(TraceStats *stats);
void trace_frame(TraceStats *stats, TraceLevel level, const char *message);
void trace_command(TraceStats *stats, const char *name);
void trace_broadcast(TraceStats *stats, size_t count);
void trace_print(const TraceStats *stats);
const char *trace_level_name(TraceLevel level);

#endif
