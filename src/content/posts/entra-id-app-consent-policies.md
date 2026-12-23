---
title: Entra ID App Consent Policies
author: Hassan Anees
pubDate: 2026-12-23
draft: true
---
This article is going to explore and demonstrate the capabilities of app consent policies along side with the Privileged Identity Management tool within Entra ID. I have been leveraging PIM a lot as a means to balance security with convenience since it supports the ability to self elevate should the need arise. This system has worked well for people who fit into the well defined Entra or Azure role. However, the issue arises when the end users themselves need to grant permissions to their internally created applications (Enterprise applications). The built in role typical role that allows this is **privileged role administrator**. A highly privileged role that practically allows you to grant anyone or anything whatever type of permissions you want. Needless to say, we want to limit how many people have this.

Yet, we still want to enable end users to focus on their work without too much friction. It would be nice if they can grant specific permissions for their applications that they created. This is where app consent policies come in!

This.

 as more developers get a handle on creating internal applications and require the need to 

Identity and Access management admins have plenty to deal with on a daily basis. The worst thing you can do is