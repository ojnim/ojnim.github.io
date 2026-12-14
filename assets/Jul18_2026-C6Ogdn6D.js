const n=`
# Brain ?
different layers/ tab to show neuro brain region`,e=`---
title: GlobalProtect for Ubuntu 26.04 version 
date: 2026-07-18
tags: [development]
---

libqt5webkit5, which is necessary for downloading GlobalProtect VPN UI as of July 18 2026, was removed from Ubuntu 26.04 LTS. There can be an update to enable using GlobalProtect VPN UI later in the future, but this post is written to provide alternative way to use GlobalProtect. Since dependency issue only occurs for UI version, you can download CLI version instead. 
<br>

### Step 1 
Download tgz file from the web and extract the folder.
<br>

### Step 2
Install GlobalProtect_deb-x.x.x.x-xxxx.deb which is a CLI version

\`\`\`
sudo apt install ./GlobalProtect_deb-x.x.x.x-xxxx.deb
\`\`\`
<br>

### Step 3
Followings are the commands for access.

\`\`\`
#connect
globalprotect connect --portal <VPN Portal address> #e.g. vpn.gatech.edu

#disconnect
globalprotect disconnect

#check status
globalprotect show --status
\`\`\``;export{e as _,n as a};
//# sourceMappingURL=Jul18_2026-C6Ogdn6D.js.map
