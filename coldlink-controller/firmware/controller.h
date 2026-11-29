#ifndef COLDLINK_CONTROLLER_H
#define COLDLINK_CONTROLLER_H

#include <stddef.h>

#define CONTROLLER_NOTE_SIZE 32
#define CONTROLLER_NAME_SIZE 16
#define CONTROLLER_SITE_SIZE 16
#define CONTROLLER_TOKEN_SIZE 32

typedef enum {
    CONTROLLER_MODE_RUN = 0,
    CONTROLLER_MODE_MAINT = 1
} ControllerMode;

typedef enum {
    CONTROLLER_ROLE_NONE = 0,
    CONTROLLER_ROLE_VIEWER = 1,
    CONTROLLER_ROLE_OPERATOR = 2
} ControllerRole;

typedef struct {
    ControllerRole role;
    char token[CONTROLLER_TOKEN_SIZE];
    char site[CONTROLLER_SITE_SIZE];
} ControllerIdentity;

typedef struct {
    char name[CONTROLLER_NAME_SIZE];
    char site[CONTROLLER_SITE_SIZE];
    int setpoint;
    int current_temp;
    int defrosting;
    ControllerMode mode;
    unsigned long command_count;
    char note[CONTROLLER_NOTE_SIZE];
} UnitState;

void controller_init(UnitState *unit, const char *name, const char *site, int setpoint);
int controller_apply_frame(UnitState *unit, const char *frame, size_t frame_length,
                           const ControllerIdentity *identity);
int controller_apply_command(UnitState *unit, const char *command,
                             const ControllerIdentity *identity);
void controller_set_note(UnitState *unit, const char *value);
void controller_print(const UnitState *unit);
const char *controller_mode_name(ControllerMode mode);
const char *controller_status_name(const UnitState *unit);
int controller_role_allows(const UnitState *unit, const ControllerIdentity *identity);

#endif
