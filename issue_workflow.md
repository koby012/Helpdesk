# Bug: Workflow with `call microflow` activity fails to load at runtime

## Summary

When a workflow containing a `call microflow` activity is created via mxcli MDL,
the Mendix runtime fails to load the model with:

```
No new model classes have arrived within ten seconds, aborting model initialization
(Class 'Workflows$CallMicroflowTask' could not be found).
```

## Environment

- mxcli version: (PoC / alpha as of 2026-05-28)
- Mendix version: 11.10.0
- OS: Windows 11

## Steps to Reproduce

1. Write an MDL script that creates a workflow with a `call microflow` activity:

```sql
create or replace workflow HD.WF_TicketEscalation
  parameter $WorkflowContext: HD.EscalationRequest
  display 'Ticket Escalation'
  overview page HD.EscalationWorkflow_Overview
begin
  call microflow HD.WFS_Escalation_Initialize;
  ...
end workflow;
/
```

2. Apply the script: `./mxcli exec script.mdl -p App.mpr`
3. Build the PAD package: `./mxcli docker build -p App.mpr --skip-check`
4. Start the runtime: `./mxcli docker up -p App.mpr --detach --wait`

## Expected Behavior

The runtime starts successfully and the workflow is available.

## Actual Behavior

The runtime crashes during model load:

```
com.mendix.m2ee.api.internal.AdminException: An error occurred while reading the Application Model
Caused by: java.lang.RuntimeException: No new model classes have arrived within ten seconds,
aborting model initialization(Class 'Workflows$CallMicroflowTask' could not be found).
```

## Analysis

The `call microflow` activity inside a workflow is serialized to BSON by mxcli
using a type that the Mendix 11.10.0 runtime does not recognize
(`Workflows$CallMicroflowTask`). The runtime expects a different class name or
structure for this activity type.

Note: `mx check` (Studio Pro validator) does **not** catch this — the MPR passes
pre-build validation but fails at runtime model load.

Also note: `alter workflow ... insert boundary event` works correctly (the boundary
event BSON is written in a compatible format). Only `call microflow` inside a
workflow body is affected.

## Workaround

Drop all workflows and their dependent microflows before building:

```sql
DROP WORKFLOW HD.WF_TicketEscalation;
DROP WORKFLOW HD.WF_SUB_ManagerReview;
```

Then recreate the workflows manually in Studio Pro.

## Additional Notes

- `call workflow` (parent→child) activity was not tested in isolation
- `user task`, `decision`, `parallel split`, `wait for notification` activities
  were written by mxcli but could not be tested at runtime due to this crash
- The boundary event (`alter workflow ... insert boundary event`) appears to
  serialize correctly based on the `mx check` passing
