# 🚀 Zero Trust Secure Portfolio Gateway
🔒 **Private Repository**

Welcome to my cloud engineering portfolio. This project moves beyond the standard static resume website by treating professional documentation as a highly protected, enterprise-grade data asset.

It implements a **serverless Zero Trust architecture** to gate-keep and securely serve my resume using Google Cloud, Next.js, and Firebase.

---

## 🔗 Quick Links
* **[View the full Architecture & Security Documentation](./ARCHITECTURE.md)**
* **[View Live Portfolio](https://my-cloud-portfolio-git-main-revanth-ps-projects.vercel.app/)** *revanth-cloud-portfolio.vercel.app*

---

## ✨ Key Features

* 🔐 **Identity-Aware Access:** Mandatory OAuth 2.0 authentication via Firebase before any document retrieval.
* 🗄️ **Secret Management:** Sensitive asset URIs are fully decoupled from the source code and stored in **Google Cloud Secret Manager**.
* 🛡️ **Zero Trust API:** A Next.js serverless backend that uses Google Cloud IAM (Service Accounts) for least-privilege resource access.
* 🚫 **Information Rights Management (IRM):** Documents are served with strict view-only flags (no downloading, printing, or copying).

---

## 🛠️ Tech Stack

* **Frontend:** Next.js 14, React, Tailwind CSS
* **Backend/Edge:** Vercel Serverless API Routes
* **Authentication:** Firebase Auth (Google OAuth)
* **Cloud Infrastructure:** Google Cloud Platform (Secret Manager, IAM, Cloud Run)

---
*Designed and Engineered by [Revanth P](https://www.linkedin.com/in/revanth-p-02j2001)*
