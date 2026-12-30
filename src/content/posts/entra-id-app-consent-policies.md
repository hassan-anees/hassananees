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

**Prerequisites:**

You will need several components to make a app consent policy

- Require the application id for the permission Group.Read.All
  - **Note:** You can find a list of permissions and their id's here [Microsoft Graph permissions reference - Microsoft Graph | Microsoft Learn](https://learn.microsoft.com/en-us/graph/permissions-reference#groupreadall)
- Entra tenant ID
- The admin role **Privileged Role Administrator** assigned to you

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

You can verify the that the app consent policy exists as well by running:

```
GET https://graph.microsoft.com/v1.0/policies/permissionGrantPolicies/test-app-consent
```

### Adding the permissions to the app consent policy

This section will should how we can add an include condition within our app consent policy.

- Run a POST request with the following

```
POST https://graph.microsoft.com/v1.0/policies/permissionGrantPolicies/ss-platform-app-consent/includes

{
  "permissionType": "application",
  "resourceApplication": "00000003-0000-0000-c000-000000000000", //public appId - Graph API
  "permissions": [
    "5b567255-7703-4780-807c-7be8301ae99b", //public id - Group.Read.All permission
  ],
  "clientApplicationIds": ["all"],
  "clientApplicationTenantIds": ["tenant-id"], //you can find this 
  "clientApplicationsFromVerifiedPublisherOnly": false
}
```

- Hi submit and you should see a 201

### Creating a custom role and attaching the app consent policy

This section will focus on creating a custom role that allows an end user to grant admin consent for a certain set of graph permissions. This will be done first by creating a custom role and attaching the newly created app consent policy **test-app-consent**.

- Decide the name and description for your new role
- Within the **rolePermissions** add the resource action "microsoft.directory/servicePrincipals/managePermissionGrantsForAll.&lt;id&gt;"
  - **Note** that the id here is the app consent policy id we created earlier. In this case it will be **test-app-consent**
- Hit **submit** and you will recieve a 201
  - If you recieve an error, it is likely that you are not elevated to **Privileged Role Administrator**

```
POST https://graph.microsoft.com/v1.0/roleManagement/directory/roleDefinitions

{
  "displayName": "Test App Consent Administrator",
  "description": "Grants admin consent subject to app consent policy",
  "isEnabled": true,
  "rolePermissions": [
    {
      "allowedResourceActions": [
        "microsoft.directory/servicePrincipals/managePermissionGrantsForAll.test-app-consent" // here is were we place the app consent policy id, at the tailend
      ]
    }
  ]
}
```

With that done, we have now a custom role with that allows end users to grant consent.

### Closing the loop with PIM

While we have now created the custom role, we need to assign it either to an individual or a group. My preference tends to be using a **role assignable group** and making the new role eligible!