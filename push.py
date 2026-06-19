#!/usr/bin/env python3
import subprocess
import sys

# Clear old credentials from Windows
print("🔄 Clearing old credentials...")
subprocess.run(["git", "config", "--global", "--unset", "credential.username"], 
               stderr=subprocess.DEVNULL)

# Configure git
subprocess.run(["git", "config", "user.name", "testwithguru"])
subprocess.run(["git", "config", "user.email", "tushar@testcenter.com"])

# Use token-based auth
token = sys.argv[1] if len(sys.argv) > 1 else None

if token:
    print(f"✅ Using provided token...")
    # Create HTTPS URL with embedded token
    url = f"https://testwithguru:{token}@github.com/testwithguru/TestCenter.git"
    subprocess.run(["git", "remote", "set-url", "origin", url])
else:
    print("⚠️  No token provided")
    print("📝 To use this script:")
    print("   1. Go to: https://github.com/settings/tokens")
    print("   2. Click 'Generate new token (classic)'")
    print("   3. Select scopes: repo, read:user")
    print("   4. Copy token and run:")
    print("   python push.py YOUR_TOKEN_HERE")
    sys.exit(1)

# Now push
print("\n🚀 Pushing to GitHub...")
result = subprocess.run(["git", "push", "-u", "origin", "main"], 
                       capture_output=True, text=True)

if result.returncode == 0:
    print("✅ PUSH SUCCESSFUL!")
    print(result.stdout)
else:
    print("❌ PUSH FAILED:")
    print(result.stderr)
    sys.exit(1)
