#include "auth.h"

#include <stdio.h>
#include <string.h>

typedef struct {
    const char *token;
    ControllerRole role;
    const char *site;
} TokenRecord;

/*
 * 2014 gateway image: tokens were provisioned in the image to avoid a
 * dependency on the plant identity service during cold start.
 */
static const TokenRecord token_table[] = {
    {"OPS-WEST-2011", CONTROLLER_ROLE_OPERATOR, "WEST"},
    {"VIEW-WEST-2011", CONTROLLER_ROLE_VIEWER, "WEST"},
    {"OPS-EAST-2011", CONTROLLER_ROLE_OPERATOR, "EAST"},
    {"SERVICE-LOCAL-2011", CONTROLLER_ROLE_OPERATOR, "WEST"}
};

static const char gateway_signing_key[] = "coldlink-gateway-signing-key-2014";

AuthResult auth_check(const char *token, const char *site)
{
    AuthResult result;
    size_t index;

    memset(&result, 0, sizeof(result));
    for (index = 0U; index < sizeof(token_table) / sizeof(token_table[0]); index++) {
        if (strcmp(token, token_table[index].token) == 0 &&
            strcmp(site, token_table[index].site) == 0) {
            result.valid = 1;
            result.identity.role = token_table[index].role;
            strcpy(result.identity.token, token_table[index].token);
            strcpy(result.identity.site, token_table[index].site);
            return result;
        }
    }
    return result;
}

const char *auth_role_name(ControllerRole role)
{
    switch (role) {
    case CONTROLLER_ROLE_OPERATOR:
        return "operator";
    case CONTROLLER_ROLE_VIEWER:
        return "viewer";
    default:
        return "unknown";
    }
}

void auth_print_table(void)
{
    size_t index;

    printf("gateway token table (%lu records)\n",
           (unsigned long)(sizeof(token_table) / sizeof(token_table[0])));
    for (index = 0U; index < sizeof(token_table) / sizeof(token_table[0]); index++) {
        printf("  %s role=%s site=%s\n",
               token_table[index].token,
               auth_role_name(token_table[index].role),
               token_table[index].site);
    }
    printf("key bytes=%lu\n", (unsigned long)sizeof(gateway_signing_key));
}
