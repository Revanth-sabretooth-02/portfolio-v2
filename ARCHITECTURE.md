# Zero Trust Secure Portfolio Gateway
**Engineering Portfolio Documentation**
**Author:** Revanth P
**Role:** Cloud Security & Reliability Engineer
**Date:** June 2026

---

## 1. Project Overview

**Objective:** To replace the standard public PDF resume link with an enterprise-grade, identity-aware security gateway that demonstrates advanced cloud architecture, IAM principles, and secure secret management.

**Core Concept:** Standard portfolios treat resumes as public static assets. This project shifts the paradigm by treating the resume as a highly protected enterprise data asset, leveraging Zero Trust principles to gate-keep and securely serve sensitive professional documentation.

---

## 2. Architecture & Tech Stack

The application utilizes a decoupled, serverless design pattern linking frontend identity states directly with cloud security resource layers.

| Layer | Technology | Service Function |
| :--- | :--- | :--- |
| **Frontend Platform** | `Next.js 14` & `React` | Server-Side Rendering (SSR) & interactive client UI components. Styled with `Tailwind CSS`. |
| **Hosting & Edge** | `Vercel` | Executes serverless API routes and hosts the globally distributed frontend network. |
| **Identity Provider** | `Firebase Auth` | Manages OAuth 2.0 Google Sign-in to establish verified user identity states. |
| **Secret Vault** | `GCP Secret Manager` | Stores the encrypted resume URL securely, completely decoupling it from the application source code. |
| **IAM Access** | `GCP Service Accounts` | Utilizes a scoped Service Account to grant least-privilege backend machine-to-machine authentication. |
| **Asset Policy** | `Google Workspace IRM` | Enforces Information Rights Management (view-only), cryptographically blocking downloads, printing, and copying. |

### Security Flow Diagram
1. **User** attempts to view the document.
2. **Next.js Frontend** triggers Firebase Auth for an Identity Handshake.
3. **Authorized POST Request** is sent to the Serverless API Route.
4. **Serverless API** uses IAM Service Account Authentication to query GCP Secret Manager.
5. **GCP Secret Manager** retrieves the Encrypted Resource URI.
6. **Google Workspace IRM** serves the View-Only Document payload back to the user.

---

## 3. Implementation Flow & Commands

### Phase 1: Local Initialization & Environment Setup
* Initialized a Next.js TypeScript project.
* Installed required Google Cloud backend SDKs and Firebase via npm:
  `npm install @google-cloud/secret-manager firebase`
* Created a `.env.local` file to securely store local credentials (GCP Project ID, Client Email, and the raw Private Key) outside of version control.

### Phase 2: Google Cloud Platform Configuration
* Created a new Service Account specifically for this application context.
* Generated a JSON key pair for programmatic access.
* Stored the secure Google Docs URL inside Secret Manager as a payload.
* Granted the Service Account the **Secret Manager Secret Accessor** IAM role to ensure least-privilege access, preventing it from modifying or deleting secrets.

### Phase 3: Serverless API Engineering
* Built a custom Next.js API route (`app/api/get-resume/route.ts`).
* Configured the `@google-cloud/secret-manager` client to initialize using injected environment variables rather than a vulnerable local JSON file.
* **Optimization:** Bypassed gRPC binary compilation overhead in Vercel by utilizing the `fallback: true` REST API configuration.

### Phase 4: Git & Continuous Deployment (CI/CD)
* Staged and committed code using standard Git workflows:
  `git add .`
  `git commit -m "feat: implemented zero trust google cloud resume gateway"`
  `git push`
* Imported the GitHub repository into Vercel for automated deployments.
* Pasted the raw contents of `.env.local` directly into the Vercel Environment Variables UI to ensure secure runtime injection without exposing keys in GitHub.

---

## 4. Bug Log & Resolutions

### Issue 1: Vercel Deployment Blocked (Invalid Git Author Email)
* **The Error:** Vercel halted the continuous integration build because the commit was authored using a local Mac hostname (`revanthp@Revanths-MacBook-Air.local`) rather than a verified GitHub email.
* **The Resolution:** Reconfigured global Git settings, amended the faulty commit to attach the correct author, and forced a push to overwrite the repository history.
* **Commands Executed:**
  `git config --global user.email "revanthpalani1@gmail.com"`
  `git commit --amend --reset-author --no-edit`
  `git push -f`

### Issue 2: GCP Private Key Parsing Error on Vercel Edge
* **The Error:** The Next.js backend crashed with a `500 Internal Server Error` when attempting to authenticate with Secret Manager. The multiline `GCP_PRIVATE_KEY` string lost its formatting (newline characters) when injected as a serverless environment variable.
* **The Resolution:** Engineered a runtime string replacement function inside the API route to reconstruct the newline characters dynamically before authentication:
  `private_key: process.env.GCP_PRIVATE_KEY?.replace(/\\n/g, '\n')`

### Issue 3: React/Tailwind JSX Whitespace Deletion
* **The Error:** The code formatter (Prettier) automatically deleted the trailing space after the word "by" in the footer, causing the text to render incorrectly as "Designed & Built byRevanth".
* **The Resolution:** Forced the React DOM to render a permanent, un-deletable space character using JSX bracket syntax:
  `Designed by{" "}<span className="text-cyan-400">revanth</span>`

### Issue 4: Third-Party View Counter Stagnation
* **The Error:** A custom visitor counter component was stuck at 105 views from local development testing and could not be reset directly from the frontend UI.
* **The Resolution:** Appended a new, unique identifier string to the URL fetch parameter (e.g., `@revanth-cloud-portfolio-v1`) to force the external backend database to initialize a fresh document starting at exactly 1.

---

## 5. Interview Pitch & Value Proposition

**The "Elevator Pitch"**
"For my personal portfolio, I wanted to go beyond just linking a public PDF. I wanted to demonstrate my cloud security skills directly through the architecture of the site itself. I built a serverless Zero Trust gateway using Next.js and Vercel. 

When you click to view my resume, you are forced to authenticate via Firebase OAuth. Once your identity is verified, my Next.js backend uses a scoped Google Cloud Service Account to securely fetch the document URL from GCP Secret Manager. Finally, the document itself is served using Google Workspace IRM, meaning the viewer cannot download, print, or copy the text. It effectively treats my resume as a highly protected, enterprise-grade data asset."

---

## 6. Anticipated Technical Interview Questions

**Q: Why use GCP Secret Manager? Why not just put the resume URL in a standard Vercel Environment Variable?**
**A:** Environment variables are static and visible to anyone with access to the deployment pipeline UI. Secret Manager provides dynamic secret rotation, centralizes auditing (Cloud Audit Logs), and allows me to enforce strict IAM boundaries. It ensures the application only retrieves the payload exactly when an authenticated user requests it, which is a core tenet of Zero Trust architecture.

**Q: How did you ensure your Google Cloud architecture wouldn't incur massive billing charges if the site got DDoSed or spammed?**
**A:** I designed the architecture strictly within Google's Always Free tier limits. Firebase Auth handles up to 50,000 MAUs, and Secret Manager allows 10,000 free operations per month. Furthermore, the Vercel edge network drops unauthenticated requests before they ever reach the Google Cloud backend. As a fail-safe, I also configured a strict billing alert in GCP for ₹100 to notify me immediately of any traffic anomalies.

**Q: Why did you use `fallback: true` in your Secret Manager client initialization?**
**A:** Vercel relies on lightweight serverless functions. The standard GCP Node.js client uses gRPC, which requires compiling C++ binaries. That often fails or drastically increases cold start times in serverless edge environments. Enabling `fallback: true` forces the client to use the standard REST API over HTTP/1.1, ensuring immediate, reliable execution on Vercel without heavy binary dependencies.

**Q: If I open the Chrome Developer Tools, can I steal the backend Service Account credentials or the Secret Manager URL?**
**A:** No. The architecture is explicitly decoupled. The Firebase client token is the only thing the frontend handles. The actual Google Cloud IAM Service Account keys and the Secret Manager initialization logic exist strictly inside the Next.js API route (`/api/get-resume`), which executes securely on a Vercel backend server and never ships to the client browser.

---

## 7. Future Scope & Scalability

1. **Audit Logging Integration:** Implement a direct connection to Firebase Firestore to log the exact verified email addresses and timestamps of every successful document fetch to track recruiter engagement and access patterns.
2. **Backend Token Verification:** Upgrade the backend API to parse and cryptographically verify the Firebase JWT (JSON Web Token) using the Firebase Admin SDK, preventing manually spoofed POST requests from bypassing the frontend UI.
3. **Edge Rate Limiting:** Implement a Redis-backed rate limiter (via Vercel KV or Upstash) to restrict API requests to 5 fetches per IP address per hour, effectively mitigating denial-of-wallet (DoW) attacks.
4. **Dynamic Content Delivery:** Expand the Secret Manager vault to hold multiple document versions (e.g., one tailored for DevOps roles, one tailored for Security roles) and serve them conditionally based on specific query parameters in the frontend route.
