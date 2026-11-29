#include <assert.h>
#include <stdio.h>
#include <string.h>
#include "controller.h"

int main(void) {
    reefer_state s;
    controller_init(&s, "CL-3101", -18);
    assert(controller_handle_frame(&s, "SETP:-20", "cl-gw-3f9a71d2") == CMD_OK);
    assert(s.setpoint_c == -20);
    assert(controller_handle_frame(&s, "DEFR:1", "cl-gw-3f9a71d2") == CMD_OK);
    assert(s.defrosting == 1);
    assert(controller_handle_frame(&s, "NOTE:seal ok", "cl-gw-3f9a71d2") == CMD_OK);
    assert(strcmp(s.note, "seal ok") == 0);
    assert(controller_handle_frame(&s, "SETP:-18", "wrong-token") == CMD_BAD_FRAME);
    assert(controller_handle_frame(&s, "XXXX:1", "cl-gw-3f9a71d2") == CMD_UNKNOWN);
    assert(controller_handle_frame(&s, "bad", "cl-gw-3f9a71d2") == CMD_BAD_FRAME);
    puts("controller tests passed");
    return 0;
}
