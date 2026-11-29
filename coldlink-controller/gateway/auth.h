#ifndef COLDLINK_AUTH_H
#define COLDLINK_AUTH_H

#include "../firmware/controller.h"

typedef struct {
    ControllerIdentity identity;
    int valid;
} AuthResult;

AuthResult auth_check(const char *token, const char *site);
const char *auth_role_name(ControllerRole role);
void auth_print_table(void);

#endif
