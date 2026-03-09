# NasadClaw: Step-by-Step Deployment Command Guide

This guide provides a detailed, step-by-step process for deploying OpenClaw for your clients, covering both initial setup and crucial security hardening. It also explains how to leverage Tailscale for secure remote deployments.

## 1. Client-Side Preparation (Mac Mini)

This section outlines the steps the client needs to perform on their Mac Mini. You will guide them through these steps, ideally via a video call.

### 1.1. Install Homebrew (if not already installed)

Homebrew is a package manager for macOS that simplifies software installation.

1.  **Open Terminal:** The client opens the `Terminal` application (found in `Applications/Utilities`).
2.  **Run Homebrew Install Command:** The client copies and pastes the following command into the Terminal and presses Enter. They will be prompted to enter their Mac password and press Enter again to confirm the installation.
    ```bash
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    ```
3.  **Follow On-Screen Instructions:** Homebrew will install Xcode Command Line Tools and then itself. This might take a few minutes.
4.  **Add Homebrew to PATH:** After installation, Homebrew will usually provide two commands to add it to the system's PATH. The client should run these two commands (they typically look like `echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> /Users/username/.zprofile` and `eval "$(/opt/homebrew/bin/brew shellenv)"`).

### 1.2. Install Docker Desktop

OpenClaw runs in Docker containers for isolation and ease of management.

1.  **Download Docker Desktop:** The client navigates to the official Docker Desktop download page:
    *   [https://docs.docker.com/desktop/install/mac-install/](https://docs.docker.com/desktop/install/mac-install/)
2.  **Install Docker Desktop:** The client downloads the appropriate `.dmg` file (Apple Chip or Intel Chip), opens it, and drags the `Docker` application to their `Applications` folder.
3.  **Launch Docker Desktop:** The client launches Docker Desktop from their Applications folder. They will need to accept the terms and conditions and grant necessary permissions.
4.  **Ensure Docker is Running:** Verify the Docker icon is visible in the macOS menu bar, indicating it's running.

### 1.3. Install Tailscale

Tailscale creates a secure, private network for remote access.

1.  **Download Tailscale:** The client navigates to the official Tailscale download page:
    *   [https://tailscale.com/download/mac](https://tailscale.com/download/mac)
2.  **Install Tailscale:** The client downloads the `.dmg` file, opens it, and drags the `Tailscale` application to their `Applications` folder.
3.  **Launch Tailscale:** The client launches Tailscale from their Applications folder.
4.  **Log In to Tailscale:** The client clicks the Tailscale icon in the menu bar, selects "Log in...", and logs in using their preferred identity provider (Google, Microsoft, Apple, etc.). This will add their Mac Mini to their personal Tailnet.
5.  **Provide Tailscale Machine Name:** The client tells you the name of their Mac Mini as it appears in their Tailscale client (e.g., `mac-mini-praha`). This is how you will connect remotely.

## 2. Remote Deployment (Your Steps via Tailscale)

Once the client has completed Section 1 and provided you with their Tailscale machine name, you can proceed with the remote deployment.

### 2.1. Connect to Client's Mac Mini via SSH

1.  **Open Terminal:** On your machine, open your Terminal application.
2.  **SSH into Client's Mac Mini:** Replace `client_username` with the client's macOS username and `client_tailscale_name` with the Tailscale machine name they provided.
    ```bash
    ssh client_username@client_tailscale_name
    ```
    *   You will be prompted for the client's Mac password. They will need to provide this to you securely (e.g., via a password manager or a temporary, secure channel).

### 2.2. Install OpenClaw

1.  **Run OpenClaw Installer:** Execute the official OpenClaw one-line installer. This will download and set up the necessary Docker containers.
    ```bash
    bash <(curl -fsSL https://raw.githubusercontent.com/OpenClaw/openclaw/main/install.sh)
    ```
    *   Follow any on-screen prompts. This command will typically install OpenClaw into `~/.openclaw`.

### 2.3. Initial OpenClaw Configuration

This involves setting up the agent, connecting to an LLM, and integrating initial tools. This is often an interactive process.

1.  **Launch OpenClaw Control UI:** OpenClaw typically starts a web-based Control UI. You can access it via a local port (e.g., `http://localhost:18789`). Since you are SSH'd in, you can use SSH port forwarding to access it from your local browser.
    *   **On your local machine (new Terminal window, NOT the SSH session):**
        ```bash
        ssh -L 18789:localhost:18789 client_username@client_tailscale_name
        ```
    *   Then, open your web browser and go to `http://localhost:18789`.
2.  **Follow On-Screen Setup:**
    *   **Create Agent:** Define the agent's name, persona, and initial goals.
    *   **Connect LLM:** Provide API keys for the chosen Large Language Model (e.g., OpenAI, Anthropic, Google Gemini).
    *   **Integrate Tools:** Connect to client's Gmail, Google Calendar, Slack, etc., by following the OAuth prompts in the UI. This will require the client to authenticate in their browser.
    *   **Configure Channels:** Set up communication channels (e.g., Telegram, iMessage).
3.  **Exit Port Forwarding:** Once configuration is complete, close the SSH port forwarding session (Ctrl+C in the Terminal window).

### 2.4. Security Hardening

This is a critical step to protect the client's data and ensure GDPR compliance.

1.  **Run OpenClaw Security Audit and Fix:** Execute the audit tool to identify and fix common security vulnerabilities.
    ```bash
    openclaw security audit --fix
    ```
2.  **Tighten File Permissions:** Ensure sensitive OpenClaw directories and configuration files have restricted access.
    ```bash
    chmod 700 ~/.openclaw
    chmod 600 ~/.openclaw/config.yaml # Or whatever your main config file is
    # Repeat for other sensitive files like credentials/*.json
    ```
3.  **Configure Gateway Binding (if not already done by --fix):** Ensure the OpenClaw Gateway only binds to `localhost` to prevent external exposure.
    *   Edit the OpenClaw configuration file (e.g., `~/.openclaw/config.yaml` or similar). You can use `nano` or `vim` via SSH.
    *   Add or modify the `gateway` section to include:
        ```yaml
        gateway:
          bind: "loopback"
        ```

### 2.5. Test and Verify

1.  **Test Agent Functionality:** Have the client interact with the agent through their chosen channel (e.g., send a message to the Telegram bot, ask it to schedule a meeting).
2.  **Verify Integrations:** Confirm that email, calendar, and other tools are working as expected.

## 3. Client Handover & Disconnecting Remote Access

This is crucial for client trust and security.

1.  **Guide Client to Revoke Tailscale Access:** Instruct the client to go to their Tailscale admin console ([https://login.tailscale.com/admin/machines](https://login.tailscale.com/admin/machines)) and remove your machine from their Tailnet, or simply remove your user account from their Tailscale network.
2.  **Alternatively, Client Logs Out of Tailscale:** The client can simply log out of the Tailscale application on their Mac Mini. This will disconnect their machine from the Tailnet.
3.  **Securely Delete Credentials (Optional but Recommended):** If you received the client's Mac password, ensure it is deleted from your records.

## 4. Agent Capabilities: PC Control and Internet Access

### 4.1. PC Control

Yes, with this implementation, OpenClaw can be configured to control aspects of the client's Mac Mini, but **this is strictly controlled and requires explicit client approval**.

*   **`system.run` Tool:** OpenClaw has a `system.run` tool that allows it to execute arbitrary shell commands on the host machine. This is powerful and potentially dangerous.
*   **Client Approval:** On macOS, `system.run` requires node pairing and explicit approval in the Mac's `Settings → Exec approvals` for the OpenClaw node. You, as the implementer, will configure this with the client's consent.
*   **Use Cases:** This capability is what allows OpenClaw to automate tasks like managing local files, running scripts, or interacting with other local applications.
*   **Security:** The `openclaw security audit` helps ensure that `system.run` is not accidentally exposed to unauthorized users or via open channels.

### 4.2. Internet Access

Yes, OpenClaw will have internet access, which is fundamental to its operation.

*   **LLM Communication:** OpenClaw needs internet access to communicate with external Large Language Models (LLMs) like OpenAI, Anthropic, or Google Gemini, unless a local LLM is used.
*   **Tool Integrations:** Many of OpenClaw's tools (e.g., Gmail, Google Calendar, Slack, web search) require internet access to function.
*   **Security:** While OpenClaw has internet access, the security hardening steps (especially binding the Gateway to `loopback` and using Tailscale for remote management) ensure that the client's Mac Mini is not directly exposed to the public internet. All inbound connections for management are secured via Tailscale.

In summary, OpenClaw is designed to be a powerful, locally-run AI agent. Its ability to control the PC and access the internet is central to its utility, but your role as `NasadClaw` is to implement these capabilities securely and with the client's full understanding and consent. This ensures maximum utility with minimal risk.


## 5. Agent Capabilities: PC Control and Internet Access Clarification

It is crucial to understand the extent of OpenClaw's capabilities regarding client PC control and internet access within this secure deployment model.

### 5.1. PC Control (Client's Mac Mini)

Yes, with the proper configuration and explicit client consent, OpenClaw can indeed control aspects of the client's Mac Mini. This capability is fundamental to its function as an autonomous agent that can automate tasks beyond simple chat responses.

*   **Mechanism:** OpenClaw utilizes a tool called `system.run` (or similar mechanisms depending on the specific OpenClaw version and installed plugins) that allows it to execute arbitrary shell commands on the host machine (the Mac Mini). This is a powerful feature that enables deep automation, such as managing local files, launching applications, or running custom scripts.
*   **Client Consent and Control:** This capability is **not enabled by default for arbitrary commands** and requires explicit approval from the client. On macOS, this typically involves:
    *   **Node Pairing:** The Mac Mini must be 
paired with the OpenClaw Gateway, which involves an approval process.
    *   **Execution Approvals:** macOS has built-in security features that require explicit user permission for applications to perform certain actions (e.g., access files, control other applications). OpenClaw leverages these, and the client will need to grant these permissions during the setup process or when the agent first attempts such an action.
    *   **`openclaw security audit`:** The `openclaw security audit` command helps ensure that the `system.run` tool is not inadvertently exposed to unauthorized users or via insecure communication channels. Your role is to configure this with the client's full understanding and consent, ensuring they are aware of the power and implications of granting such access.
*   **Examples of PC Control:**
    *   Opening specific applications or documents.
    *   Moving, copying, or deleting files on the local filesystem.
    *   Running custom scripts to automate complex tasks.
    *   Interacting with browser-based applications (if a browser node is configured).

### 5.2. Internet Access

Yes, OpenClaw will have access to the internet, and this is a fundamental requirement for its operation. The internet access is used for several critical functions:

*   **Large Language Model (LLM) Communication:** Unless a fully local LLM is deployed (which is more resource-intensive and less common for initial setups), OpenClaw needs internet access to send prompts to and receive responses from external LLM providers (e.g., OpenAI, Anthropic, Google Gemini).
*   **Tool Integrations:** Many of OpenClaw's powerful tools rely on internet connectivity to function. This includes:
    *   **Email (Gmail, Outlook):** Sending and receiving emails.
    *   **Calendar (Google Calendar):** Managing events and schedules.
    *   **Messaging (Slack, Telegram):** Interacting with team members or clients.
    *   **Web Search:** Gathering information from the internet.
    *   **Other SaaS Applications:** Connecting to various cloud-based services.
*   **Updates and Maintenance:** OpenClaw itself, its plugins, and underlying Docker images may require internet access for updates and security patches.

**Security Implications of Internet Access:**

While OpenClaw has internet access, the implementation strategy you are using (binding the Gateway to `loopback` and using Tailscale for remote management) significantly enhances security:

*   **No Direct Public Exposure:** The client's Mac Mini running OpenClaw is **not directly exposed to the public internet**. This means there are no open ports on the client's router that an attacker could scan or exploit.
*   **Secure Remote Management via Tailscale:** All remote access for you (the service provider) is channeled through the secure, encrypted Tailscale network. This ensures that your management connection is private and authenticated.
*   **Agent's Outbound Connections:** The agent's outbound connections to LLMs and other tools are standard HTTPS requests, similar to how any other application on the Mac Mini would access the internet. The security of these connections relies on standard internet security protocols (TLS/SSL).

In summary, OpenClaw is designed to be a powerful, locally-run AI agent that can interact with both the client's local machine and the internet. Your role as `NasadClaw` is to implement these capabilities securely, transparently, and with the client's full understanding and consent, ensuring they receive maximum utility with minimal risk.
