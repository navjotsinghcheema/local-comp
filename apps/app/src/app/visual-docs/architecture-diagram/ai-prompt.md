Help me create an interactive architectural diagram as a react/nextjs component for services used in this project

The application is a monorepo of multiple services, relies on setting up 4 .env files to work

Please also suggest gaps in the arcitecture

Bun
- package manager

Turbo
- App Bundler

Seems to have two apps
- A customer facing app
- Admin portal which has minimal features as of now

Axios
- to make external https calls
- interceptors -> to modify a service call or response before it is consumed

Next.js
- for server side rendering react componenets
- routing within the application

State management
- Zustand
- custom events attached to the window element

better-auth
- for authentication from external 2FA platforms like google and github

S3 bucket
- For task attachments

Resend
- Emails

Prisma
- Connects to PostgreSQL database (can be locally sourced) 
- provides programmatical access to the database
- can create a schema of the db, seed initial/backup data

Trigger.dev
- builds and manages AI long-running agents and workflows to avoid hitting timeouts. 
- Can be thought of a smarter (AI powered) Lambda function
- Automates tasks based on triggers within the app like integration tests
- Can also be subscribed for realtime updates. e.g. callbacks following task completion
- Being used to deploy to production (deploy:trigger-prod command from package.json)
- Verified from Trigger-dev that onboarding-organisation and create-fleet-label-for-org were run on trigger.dev
- From official docs, examples of Trigger.dev usage are
    - can help translating content to other languages
    - refines output through iterative feedack loops
    - verify/moderate content
    - deep research

Upstash (Redis service)
- Being used to store the step status of various forms accross the application
- Serves as faster storage for caching, message queues, sessions storage, real time data processing
- Only recommended for complex workdlows as per gemini AI 

Open AI 
- AI chat feature in the application
- Auto generated policies, risks, vendors


Honerable mentions among the helping packages
- Zod
    - schema validation with static type inference
    - generates dynamic user interfaces based on user intent
    - ensure AI outputs are correctly formatted for downstream processing
    - validate complex nested data strcutures before they're used in production
- radix-ui
    - component library used for various components
- lucide-react
    - Vector(SVG) based icons which can be exported as React components
    - Modern, free/open-source and lightweight icons
- Tailwind css
    - for styling the react comoponents