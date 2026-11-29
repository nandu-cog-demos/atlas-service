#include "gateway.h"

#include <stdio.h>
#include <string.h>

int main(void)
{
    Gateway gateway;
    char wire[256];
    size_t index;

    gateway_init(&gateway, "WEST");
    strcpy(wire, "TOKEN=OPS-WEST-2011;SITE=WEST;BCAST=0;LEN=0200;DATA=NOTE:");
    index = strlen(wire);
    while (index < 200U) {
        wire[index++] = 'A';
    }
    wire[index] = '\0';
    printf("sending %lu-byte declared frame through gateway\n",
           (unsigned long)strlen(wire));
    return gateway_receive_line(&gateway, wire);
}
