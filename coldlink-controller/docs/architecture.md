# Architecture

The estate is a small, deterministic model of an older reefer controller deployment:

    stdin-style wire frame
            |
            v
    gateway/gateway.c  -> gateway/auth.c
            |
            +--> one unit or every WEST unit
                            |
                            v
                 firmware/controller.c
                            |
                 state + telemetry + diagnostics

The gateway receives a semicolon-delimited frame containing a token, site,
broadcast flag, declared length, and command payload. The payload uses the
legacy '|' sequence delimiter. Real deployments might use MQTT or BACnet
between a site gateway and equipment; this training target intentionally uses
plain memory and stdin-style calls instead.

The code intentionally has both scanner-visible defects (fixed-buffer writes,
hardcoded credentials, unchecked conversions and unsafe logging) and a
scanner-invisible authorization defect. The demo path is deterministic so an
investigator can reproduce the chain, then use a separate remediation change
to add role checks, strict framing, bounded copies, and per-unit scope.
