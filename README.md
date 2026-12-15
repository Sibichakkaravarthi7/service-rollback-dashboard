# Service Rollback Dashboard

A local web dashboard that compares release versions against an error budget, excludes releases with too little traffic, and prepares a Kubernetes rollback command for an operator.

## Run

Use Node.js 22 or later. No package installation is required.

```sh
npm start
npm test
```

Open http://127.0.0.1:3004. Set PORT to select a different port.

## Data

The included releases.example.json contains fictitious checkout-api metrics. Set RELEASES_FILE to a JSON file exported by your monitoring pipeline. Refresh reloads that file. Each release needs version, Kubernetes revision, deployedAt, requests and errors measured over a comparable observation window. Configure minRequests and maxErrorRate for your service.

Eligible rollback targets must precede the current revision and deployment timestamp, meet the minimum request count, and stay within the error-rate threshold. The newest eligible revision appears first.

The UI displays the kubectl command for the chosen target. Verify your current Kubernetes context, revision availability and database migration compatibility before executing it.

## Limits

This version reads metrics snapshots and prepares rollback commands. It does not query Prometheus or execute rollbacks. Historical health cannot guarantee present-day compatibility. Host it locally while using real operational data; the included server has no authentication.

Created for Sibi Chakkaravarthi's portfolio.
