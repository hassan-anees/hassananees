---
title: Entra ID App Consent Policies
author: Hassan Anees
pubDate: 2026-12-23
draft: true
---
This article is going to explore and demonstrate the capabilities of app consent policies along side with the Privileged Identity Management tool within Entra ID. 

I have been leveraging PIM a lot as a means to balance security with convenience since it supports the ability to self elevate should the need arise. This system has worked well for people who fit into the well defined Entra or Azure role. However, the issue arises when the end users themselves need to grant permissions to applications. 

The built-in role that allows this capability out of the box is **privileged role administrator**. A highly privileged role that practically allows you to grant anyone or anything whatever type of permissions you want. Needless to say, we want to limit how many people have this.

Yet, we still want to enable end users to focus on their work without too much friction. It would be nice if they can grant a pre-approved set of permissions for their applications that they created. This is where app consent policies come in!

**App Consent Policies**

These policies a set of conditions that allow 1. a certain set of users 2. grant specific set of permissions 3. to certain applications.

---

### Checking existing app consent policies

1. Head over to [entra.microsoft.com](http://entra.microsoft.com) and elevate to Privileged Role Administrator
2. Head over to [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and sign in via the top right
3. Check the existing policies

```
GET https://graph.microsoft.com/v1.0/policies/permissionGrantPolicies?$select=id,displayName,description
```

**Note**: if you have not created policies before, all you will see are app consent policies that start with **microsoft**

**Example below**

![Showing existing app consent policies. Microsoft ones start with microsoft and cannot be deleted.](../../assets/existing-app-consent.png)

### Creating a new app consent policy

- Select **POST** for your HTTP method
- Place the following URL and request Body

```
POST https://graph.microsoft.com/v1.0/policies/permissionGrantPolicies

{
  "id": "test-app-consent",
  "displayName": "Test App Consent Policy",
  "description": "This is an empty app consent policy for testing"
}
```

You will receive the following result

![creating-app-consent.png](../../assets/creating-app-consent.png)