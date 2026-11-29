CC ?= gcc
CFLAGS ?= -std=c99 -Wall -Wextra -Wpedantic -g -D_POSIX_C_SOURCE=200809L
CPPFLAGS ?= -I. -Ifirmware -Igateway
LDFLAGS ?=

FIRMWARE = firmware/controller.c firmware/telemetry.c firmware/diagnostics.c
GATEWAY = gateway/gateway.c gateway/auth.c gateway/protocol.c gateway/trace.c

.PHONY: all clean test demo overflow

all: test demo

test: build/test_controller build/test_gateway
	./build/test_controller
	./build/test_gateway

demo: build/demo_chain
	./build/demo_chain

overflow: build/overflow_probe
	./build/overflow_probe

build:
	mkdir -p build

build/test_controller: build firmware/test_controller.c $(FIRMWARE)
	$(CC) $(CFLAGS) $(CPPFLAGS) $(LDFLAGS) -o $@ firmware/test_controller.c $(FIRMWARE)

build/test_gateway: build gateway/test_gateway.c $(FIRMWARE) $(GATEWAY)
	$(CC) $(CFLAGS) $(CPPFLAGS) $(LDFLAGS) -o $@ gateway/test_gateway.c $(FIRMWARE) $(GATEWAY)

build/demo_chain: build gateway/demo_chain.c $(FIRMWARE) $(GATEWAY)
	$(CC) $(CFLAGS) $(CPPFLAGS) $(LDFLAGS) -o $@ gateway/demo_chain.c $(FIRMWARE) $(GATEWAY)

build/overflow_probe: build gateway/overflow_probe.c $(FIRMWARE) $(GATEWAY)
	$(CC) $(CFLAGS) $(CPPFLAGS) -fsanitize=address -fno-omit-frame-pointer -o $@ gateway/overflow_probe.c $(FIRMWARE) $(GATEWAY)

clean:
	rm -rf build
