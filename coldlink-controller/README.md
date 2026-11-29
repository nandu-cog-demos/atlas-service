# Arctis ColdLink controller estate

> **INTENTIONALLY VULNERABLE DEMO — FICTIONAL — LOOPBACK/STDIN ONLY — DO NOT DEPLOY**

This is a deliberately vulnerable, self-contained training target that resembles a fifteen-year-old embedded C refrigeration fleet. It is intended for a local Devin Security validation and remediation walkthrough. It has no socket listener, broker connection, production identity, or physical-device integration. The only input path is the command-line demo and test harness.

## Build and run

The project uses C99 and plain gcc; no external libraries are required.

    make
    make test
    make demo
    make overflow

make test builds deterministic assertion-based tests for the controller and gateway. make demo sends one crafted stdin-style frame through the gateway and prints each unit before and after the command. make overflow is an AddressSanitizer probe that intentionally aborts when the declared gateway frame length reaches beyond its fixed buffer; run it only in this local training directory.

The demo input is:

    TOKEN=VIEW-WEST-2011;SITE=WEST;BCAST=1;LEN=0070;DATA=MODE:MAINT|DEFR:1

The gateway authenticates the viewer token, the gateway parser forwards a command sequence, the controller's maintenance-mode path skips the role check for the following defrost command, and the site broadcast applies it to all four WEST units. This is intentionally unsafe behavior for source validation; it is not a safe command protocol.

## Components

- firmware/controller.c/.h: unit state and the legacy text command parser.
- firmware/telemetry.c/.h: fixed-size telemetry history and alarm calculations.
- firmware/diagnostics.c/.h: boot, frame, alarm, and snapshot diagnostics.
- gateway/auth.c/.h: a hardcoded image token table.
- gateway/gateway.c/.h: fixed-size frame assembly, authentication, and site broadcast.
- gateway/protocol.c/.h: old protocol field rules and helper routines.
- gateway/trace.c/.h: gateway trace counters.
- gateway/demo_chain.c: deterministic end-to-end chain demonstration.

The source deliberately retains old-style globals, fixed buffers, strcpy, sprintf-style formatting patterns, atoi, and terse dated maintenance notes. The realistic scanner findings in findings/blackduck-coverity-export.csv are synthetic records for this estate; they are not claims about a production system.
