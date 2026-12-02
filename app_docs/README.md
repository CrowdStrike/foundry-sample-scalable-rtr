# Scalable RTR

Scalable RTR checks Windows hosts for files and registry keys. Each job lists what to look for and which hosts to check. The app runs the job through a Falcon Fusion workflow that uses Real Time Response (RTR), either once or on a schedule.

## What the app needs

The hosts need the Falcon sensor and must be reachable by RTR, because each job runs RTR commands on them. You also need permission to install Falcon Foundry apps.

The app asks for these API scopes when you install it: Real time response (admin): write, Hosts: read and write, Host groups: read, Workflow: read and write, and User Management: read.

## Create a job

Open **Scalable RTR** from the app's navigation and select **Create job**. The job wizard has four steps.

1. **Enter details.** Give the job a unique name, and optionally a description and the people to notify.

   ![The first step of the Create Job wizard, with fields for the job name, description, and people to notify](scalable-rtr-create-job.png)

2. **Build query.** Choose whether to check for files or registry keys, then enter the file paths, or the registry keys and values, to look for.
3. **Choose target hosts.** Select specific hosts or host groups. If a host is offline, the job runs when it comes back online, for up to 7 days.
4. **Set schedule.** Run the job now, or schedule it for later. A scheduled job can repeat on the days you choose until an end date.

## See the results

The app's navigation has three pages:

- **All Jobs** lists every job, with its targeted hosts, when it last ran and will next run, and how often it repeats.
- **Run History** shows each run, with its status (completed, failed, or in progress), when it ran, and how long it took.
- **Audit Log** records each change to a job: what was done, who did it, when, and the job version.
