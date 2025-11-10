can you create a route diagram if I provide the list of routes and the route links (reasons why those routes are connected or navigate among)

FOR THE USER FACING APPLICATION

Root route (/)
- Navigates to /auth if no session in detected
- If no active organisation is detected
    - Redirect to /invite/[inviteId]
    - Else redirect to /setup
- If intent is to create a new org, redirect to /setup with state
- If org exists but onboarding is not complete -> redirect to /onboarding/[orgId]
- If member record is not found
    - redirect to /setup
    - else, redirect to /[orgId]/frameworks

Auth route (/auth)
- If orgId and inviteCode are found
    - Redirect to /setup
    - Else redirect to /

Invite route (invite/[inviteId])
- If no session found, redirect to `/auth?inviteCode={$inviteCode}`
- If inviteId does not exist or is not pending, navigate to /
- If inviteId does not match with user details, user has the option to logout
- If the user accepts invite, gets redirected to /

Setup route (/setup)
- If session is valid, intent is not ‘create-additional’, userOrg search was successful
    - If onboardingCompleted is true on the org details, redirect to /onboarding/[orgId]
    - If onboardingCompleted is false, redirect to /[orgId]/frameworks
- If while loading setup, session or the user is invalid, redirect to /auth

SetupId route (/setup/[setupId])
- If session or user is invalid, redirect to /auth
- If setup session is invalid or expired, redirect to /setup
- If invite code is found in url, redirect to /invite/[inviteCode]
- If form is submitted, organisation gets created and redirect happens to /upgrade/[orgId]

Go id route (/go/[id])
- Unable to find any redirect to this route. Work in progress maybe?

Onboarding org route (/onboarding/[orgId])
- If session or user in the session is invalid, redirect to /auth
- If organisation is not found in database, redirect to /not-found route
- If onboarding is already completed, redirect to /[orgId]/
- If organisation does not have access, redirect to /upgrade/[orgId]
- If successful, redirect to Organisation dashboard(/[orgId])

Organisation dashboard (/[orgId])
- If invalid session, redirect to /auth
- If invalid organisation, redirect to /not-found
- If invalid member (can also be referred to as user), redirect to /auth/unauthorized
- If member is an employee, redirect to /no-access
- If organisation does not have access or has not completed onboarding, redirect to /onboarding/[ordId]
- Redirect to /[orgId]/frameworks

Frameworks (/[orgId]/frameworks)
- If invalid session, redirect to login
- If org is valid and onboarding is not complete, redirect to /onboarding/[orgId]

Shared triggers 
- side panel which only shows when user in sub routes of /orgId from the list including their sub routes [‘/frameworks’, ‘/policies’, ‘/tasks’, ‘/people’, ‘/risks’, ‘/vendors’, ‘/integrations’, ‘/cloud-tests’, ‘settings-page’]
- It has buttons to navigate from any of these to any of these

FOR ADMIN PORTAL

Auth route
- similar responsibilities as the user facing application

Home route /[orgID]
- similar redirects to auth as the above

Policy route /policy/[policyID]