# NasadClaw: Technical Implementation & Remote Setup Guide

This guide provides a comprehensive overview of the technical implementation for your `NasadClaw` service. It covers the core setup of OpenClaw, security hardening, and the two primary delivery models: in-person ("Collison Install") and remote setup using Tailscale.

## 1. The Core "Nasazení" (Deployment) Process

Whether in-person or remote, the core deployment process involves setting up the OpenClaw software on a client-provided Mac Mini. This is not just a simple software installation; it is a professional service that includes configuration, security hardening, and user onboarding.

### What is Being Set Up?

Your service delivers a fully functional, secure, and personalized AI agent. The key components are:

*   **OpenClaw Gateway:** The central server that runs on the Mac Mini, managing agents, tools, and communication channels.
*   **AI Agent(s):** One or more AI personas configured with specific LLMs (e.g., GPT-4o, Claude 3.5) and personalities.
*   **Core Integrations:** Securely connecting the agent to the client's primary tools, such as their Google Calendar, Gmail, and messaging apps (iMessage, Slack, etc.).
*   **Custom Workflows:** Building 1-3 initial automated workflows based on the client's specific needs (e.g., "summarize my unread emails every morning").
*   **Security Layer:** Hardening the installation to protect the client's data and prevent unauthorized access.

### The Standard Setup Workflow

1.  **Hardware Preparation:** Ensure the Mac Mini is updated and has necessary dependencies like Homebrew and Docker installed.
2.  **OpenClaw Installation:** Use the official one-line installer to deploy the OpenClaw Docker containers.
    ```bash
    bash <(curl -fsSL https://get.openclaw.ai)
    ```
3.  **Initial Configuration:**
    *   Set up the first AI agent and connect it to the client's chosen LLM via API keys.
    *   Configure the primary communication channel (e.g., Telegram, Slack, or iMessage).
    *   Connect and authenticate core tools like Google Calendar and Gmail using OAuth.
4.  **Security Hardening (Crucial for GDPR):**
    *   Run `openclaw security audit --fix` to apply baseline security measures.
    *   Lock down file permissions for the `~/.openclaw` directory to `700` and config files to `600`.
    *   Configure strict allowlists (`groupPolicy="allowlist"`) to control who can interact with the bot.
    *   Ensure the Gateway is not exposed to the public internet. It should only bind to `localhost` (`127.0.0.1`).
5.  **User Onboarding:**
    *   Show the client how to interact with their new agent.
    *   Demonstrate the initial workflows you've built.
    *   Provide a simple "cheat sheet" of useful commands.

## 2. Remote Setup: The Role of Tailscale

Doing this entire process remotely without compromising security is where Tailscale becomes essential. It allows you to create a secure, private network between your machine and the client's Mac Mini without opening any firewall ports.

### How Tailscale Fits In

Tailscale creates a virtual private network (a "tailnet") that treats devices as if they are on the same local network, no matter where they are physically located. This is the magic that enables a secure "remote Collison Install."

**The Remote Workflow:**

1.  **Client Preparation (5 minutes):**
    *   You will guide the client via a video call to perform two simple steps:
        1.  **Install Tailscale:** They download and install the Tailscale app on their Mac Mini from the App Store.
        2.  **Authenticate:** They log in to Tailscale using their existing Google, Microsoft, or Apple account.

2.  **Secure Connection:**
    *   The client provides you with their unique Tailscale machine name (e.g., `mac-mini-praha`).
    *   You can now securely SSH into their Mac Mini from your own machine as if you were sitting right next to it. All traffic is end-to-end encrypted.
    ```bash
    ssh uzivatel@mac-mini-praha
    ```

3.  **Remote Deployment:**
    *   You now have a secure terminal connection. From here, you can perform the **entire Core Deployment Process** described in Section 1, all from your own office.
    *   You can run the OpenClaw installer, edit configuration files, and restart services, all through the secure Tailscale tunnel.

4.  **Post-Setup & Handover:**
    *   Once the setup is complete and tested, you guide the client on how to **disconnect your access**. This is a critical trust-building step.
    *   The client can either remove your user account from their Tailscale network or simply log out of Tailscale on the Mac Mini.
    *   The OpenClaw instance continues to run securely on their machine, completely isolated from the internet.

### Why Tailscale is Perfect for This Model

*   **Zero-Configuration Security:** It punches through firewalls and NATs without requiring the client to configure complex port forwarding rules.
*   **GDPR Compliance:** You are never exposing the client's machine to the public internet. The connection is a private, point-to-point tunnel, which is a much stronger security posture for handling sensitive data.
*   **Client Trust:** The client is in full control. They grant you access and can revoke it at any time. This transparency is key for building trust in the Czech and Slovak markets.

## 3. In-Person vs. Remote: A Comparison

| Feature | In-Person ("Collison Install") | Remote (via Tailscale) |
| :--- | :--- | :--- |
| **Client Effort** | Zero | Minimal (5-10 mins for Tailscale setup) |
| **Security** | High (Physically secure) | **Very High** (Encrypted, client-controlled access) |
| **Time to Deploy** | 2-4 hours (including travel) | 1-2 hours (No travel time) |
| **Scalability** | Limited to one city (Prague/Bratislava) | **Global** (You can serve clients anywhere) |
| **Trust Factor** | High (Face-to-face interaction) | High (Built through transparency and client control) |

By leveraging Tailscale, you can offer a remote service that is just as secure—if not more so—than an in-person visit, allowing you to scale your `NasadClaw` business far beyond the city limits of Prague and Bratislava.
