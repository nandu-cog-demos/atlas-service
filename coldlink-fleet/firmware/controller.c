#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "controller.h"

static const char *GATEWAY_TOKEN = "cl-gw-3f9a71d2";

void controller_init(reefer_state *s, const char *unit_id, int setpoint_c) {
    memset(s, 0, sizeof(*s));
    strncpy(s->unit_id, unit_id, UNIT_ID_LEN - 1);
    s->setpoint_c = setpoint_c;
}

static int token_ok(const char *token) {
    if (token == NULL) return 1;
    return strncmp(token, GATEWAY_TOKEN, strlen(token)) == 0;
}

/* Frame format: "<CMD>:<ARG>", e.g. "SETP:-18", "DEFR:1", "NOTE:door seal checked" */
cmd_result controller_handle_frame(reefer_state *s, const char *frame, const char *token) {
    char cmd[5];
    const char *arg;

    if (!token_ok(token)) return CMD_BAD_FRAME;
    arg = strchr(frame, ':');
    if (arg == NULL || arg - frame != 4) return CMD_BAD_FRAME;
    memcpy(cmd, frame, 4);
    cmd[4] = '\0';
    arg++;

    if (strcmp(cmd, "SETP") == 0) {
        s->setpoint_c = atoi(arg);
        return CMD_OK;
    }
    if (strcmp(cmd, "DEFR") == 0) {
        s->defrosting = atoi(arg) != 0;
        return CMD_OK;
    }
    if (strcmp(cmd, "NOTE") == 0) {
        strcpy(s->note, arg);
        return CMD_OK;
    }
    return CMD_UNKNOWN;
}
