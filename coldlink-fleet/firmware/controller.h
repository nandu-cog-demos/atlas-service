#ifndef COLDLINK_CONTROLLER_H
#define COLDLINK_CONTROLLER_H

#define UNIT_ID_LEN 16
#define NOTE_LEN 32

typedef struct {
    char unit_id[UNIT_ID_LEN];
    int setpoint_c;
    int defrosting;
    char note[NOTE_LEN];
} reefer_state;

typedef enum { CMD_OK = 0, CMD_BAD_FRAME = 1, CMD_UNKNOWN = 2 } cmd_result;

void controller_init(reefer_state *s, const char *unit_id, int setpoint_c);
cmd_result controller_handle_frame(reefer_state *s, const char *frame, const char *token);

#endif
