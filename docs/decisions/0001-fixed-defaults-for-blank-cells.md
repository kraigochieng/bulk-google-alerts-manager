# 1. Fixed defaults for blank cells

## Status

Accepted

## Context

The review step let the user set and save the values of blank cells. The owner does not want this choice.

## Decision

A blank cell always uses the built-in default. The review step shows the defaults as read-only text.

## Consequences

- A user who saved other defaults gets the built-in defaults.
- To use another value, the user sets it in the file or in the row editor.
- The change is breaking, because it removes a user-facing option.
