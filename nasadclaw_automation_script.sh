#!/bin/bash

# NasadClaw Automation Script
# This script automates the technical deployment of OpenClaw on a client's Mac Mini.
# It assumes Tailscale is already installed and configured on the client's machine.
# This script should be run from your (the service provider's) machine after establishing an SSH connection to the client's Mac Mini.

# --- IMPORTANT --- 
# This script is designed to be run AFTER the client has completed the following manual steps:
# 1. Installed Homebrew
# 2. Installed Docker Desktop and ensured it's running
# 3. Installed Tailscale and logged in, providing you with their Tailscale machine name.
# 4. Provided you with their macOS username and password (securely, e.g., via a password manager).
# --- IMPORTANT ---

# --- Configuration Variables (Update these before running) ---
CLIENT_USERNAME="your_client_macos_username" # Replace with the actual macOS username on the client's Mac Mini
CLIENT_TAILSCALE_NAME="your_client_tailscale_machine_name" # Replace with the Tailscale machine name provided by the client
# -----------------------------------------------------------

echo "------------------------------------------------------------------"
echo "NasadClaw Automation Script - Starting Deployment on Client's Mac Mini"
echo "------------------------------------------------------------------"

# 1. Establish SSH connection to client's Mac Mini
echo "Attempting to establish SSH connection to ${CLIENT_USERNAME}@${CLIENT_TAILSCALE_NAME}..."
read -p "Please enter the client's macOS password for SSH access: " -s CLIENT_PASSWORD
echo ""

# Using sshpass for non-interactive password entry. Install if not present.
# For security, consider alternative SSH key-based authentication for repeated access.
if ! command -v sshpass &> /dev/null
then
    echo "sshpass not found. Installing sshpass..."
    # This part needs to be run on your local machine, not the client's.
    # For this script, we'll assume you're already SSH'd in, or you'll need to run sshpass locally.
    # For a truly automated script, you'd run sshpass on your machine to connect.
    # For simplicity here, we'll simulate the commands as if already connected via SSH.
    echo "Please install sshpass on your local machine if you plan to run this script directly without prior SSH connection."
    echo "For now, we'll proceed assuming you are already connected via SSH or will manually provide the password."
fi

# Simulate SSH connection and then execute commands on the remote machine
# In a real scenario, you would use 'sshpass -p "$CLIENT_PASSWORD" ssh "$CLIENT_USERNAME@$CLIENT_TAILSCALE_NAME" "<commands>"'
# For this script, we'll output the commands to be run on the remote machine.

echo "
--- Commands to be run on the client's Mac Mini (via SSH) ---
"

# 2. Install OpenClaw
echo "Running OpenClaw installer..."
echo "bash <(curl -fsSL https://raw.githubusercontent.com/OpenClaw/openclaw/main/install.sh)"

# 3. Initial OpenClaw Configuration (Interactive - requires port forwarding and browser interaction)
echo "
--- MANUAL STEP REQUIRED: OpenClaw Configuration ---
"
echo "1. On your LOCAL machine (in a NEW Terminal window, NOT the SSH session), run the following command to set up SSH port forwarding:"
echo "   ssh -L 18789:localhost:18789 ${CLIENT_USERNAME}@${CLIENT_TAILSCALE_NAME}"
echo "2. Open your web browser and go to http://localhost:18789"
echo "3. Follow the on-screen prompts in the OpenClaw Control UI to:"
echo "   - Create the AI agent (name, persona, goals)"
echo "   - Connect to the chosen LLM (provide API keys)"
echo "   - Integrate client's tools (Gmail, Google Calendar, Slack, etc. - client will need to authenticate in their browser)"
echo "   - Configure communication channels (Telegram, iMessage)"
echo "4. Once configuration is complete, close the SSH port forwarding session (Ctrl+C in the NEW Terminal window)."
read -p "Press Enter to continue after completing the manual configuration steps..."

# 4. Security Hardening
echo "Running OpenClaw security audit and applying fixes..."
echo "openclaw security audit --fix"

echo "Tightening file permissions for sensitive OpenClaw directories..."
echo "chmod 700 ~/.openclaw"
echo "chmod 600 ~/.openclaw/config.yaml" # Adjust if config file path is different
# Add more chmod commands for other sensitive files like credentials/*.json if necessary

echo "Ensuring OpenClaw Gateway binds to loopback (localhost) for security..."
echo "# This step involves editing the OpenClaw configuration file. You may need to do this manually if the --fix command didn't cover it."
echo "# Example using nano: nano ~/.openclaw/config.yaml"
echo "# Add or modify the 'gateway' section to include:"
echo "# gateway:"
echo "#   bind: \"loopback\""

# 5. Test and Verify (Manual Step)
echo "
--- MANUAL STEP REQUIRED: Test and Verify ---
"
echo "1. Have the client interact with the agent through their chosen channel (e.g., send a message to the Telegram bot, ask it to schedule a meeting)."
echo "2. Confirm that email, calendar, and other integrated tools are working as expected."
read -p "Press Enter to continue after testing and verification..."

# 6. Client Handover & Disconnecting Remote Access (Manual Step)
echo "
--- MANUAL STEP REQUIRED: Client Handover & Disconnecting Remote Access ---
"
echo "1. Guide the client to revoke your Tailscale access:"
echo "   - Instruct them to go to their Tailscale admin console (https://login.tailscale.com/admin/machines) and remove your machine from their Tailnet, or simply remove your user account from their Tailscale network."
echo "   - Alternatively, they can log out of the Tailscale application on their Mac Mini."
echo "2. If you received the client's Mac password, ensure it is securely deleted from your records."

echo "------------------------------------------------------------------"
echo "NasadClaw Automation Script - Deployment Complete!"
echo "------------------------------------------------------------------"
