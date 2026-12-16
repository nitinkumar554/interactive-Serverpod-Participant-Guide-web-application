export interface ResourceLink {
  id: string;
  label: string;
  url: string;
  description: string;
  category: 'console' | 'docs' | 'sdk';
}

export interface GuideCommand {
  id: string;
  label: string;
  command: string;
  note?: string;
  terminalLabel?: string;
}

export interface GuideTask {
  id: string;
  label: string;
  detail: string;
  link?: {
    text: string;
    url: string;
  };
}

export interface GuideTip {
  title: string;
  body: string;
  command?: string;
  link?: {
    text: string;
    url: string;
  };
}

export interface GuideStep {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  phase: 'setup' | 'build' | 'deploy';
  summary: string;
  tasks: GuideTask[];
  commands: GuideCommand[];
  tip?: GuideTip;
}

export interface ProjectFolderSpec {
  suffix: string;
  role: string;
  editMode: 'You edit this' | 'Auto-generated';
  summary: string;
  keyPaths: { path: string; purpose: string }[];
}

export interface CodeExampleTab {
  id: 'model' | 'endpoint' | 'client';
  label: string;
  filePathTemplate: string;
  language: string;
  description: string;
  codeTemplate: string;
}

export const IMPORTANT_LINKS: ResourceLink[] = [
  {
    id: 'console',
    label: 'Serverpod Cloud Console',
    url: 'http://serverpod.dev/to/hackfusion-console',
    description: 'Sign up for your 30-day free trial, create a project, and deploy your backend.',
    category: 'console',
  },
  {
    id: 'quickstart',
    label: 'Official Quickstart',
    url: 'http://serverpod.dev/to/hackfusion-quickstart',
    description: 'Latest CLI commands, PATH setup details, and deployment instructions.',
    category: 'docs',
  },
  {
    id: 'flutter-install',
    label: 'Flutter SDK Installation',
    url: 'https://docs.flutter.dev/get-started/install',
    description: 'Install Flutter (which includes the Dart SDK required for Serverpod CLI).',
    category: 'sdk',
  },
];

export const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'step-1',
    number: '01',
    shortTitle: 'Set Up Computer',
    title: 'Set Up Your Computer',
    phase: 'setup',
    summary:
      'Install the core development tools before creating your project, then confirm your local toolchain is healthy.',
    tasks: [
      {
        id: 's1-flutter',
        label: 'Install Flutter SDK (includes Dart)',
        detail: 'Follow the official OS-specific installation guide so both flutter and dart commands are ready.',
        link: {
          text: 'Flutter install docs',
          url: 'https://docs.flutter.dev/get-started/install',
        },
      },
      {
        id: 's1-docker',
        label: 'Install and launch Docker Desktop',
        detail: 'Required to run the local PostgreSQL database and Redis containers for Serverpod.',
      },
      {
        id: 's1-ide',
        label: 'Prepare an IDE (VS Code or Android Studio)',
        detail: 'Install the Flutter and Dart extensions for code completion, debugging, and formatting.',
      },
      {
        id: 's1-git',
        label: 'Verify Git and a GitHub account',
        detail: 'Set up your repository early so your team can share code and commit changes smoothly.',
      },
      {
        id: 's1-verify',
        label: 'Confirm flutter doctor and docker --version succeed',
        detail: 'Run both verification commands in your terminal and resolve any missing dependencies.',
      },
    ],
    commands: [
      {
        id: 'cmd-flutter-doctor',
        label: 'Verify Flutter & Dart setup',
        command: 'flutter doctor',
        terminalLabel: 'Terminal',
      },
      {
        id: 'cmd-docker-version',
        label: 'Verify Docker Desktop is installed',
        command: 'docker --version',
        terminalLabel: 'Terminal',
      },
    ],
  },
  {
    id: 'step-2',
    number: '02',
    shortTitle: 'Install Serverpod',
    title: 'Install Serverpod CLI',
    phase: 'setup',
    summary:
      'Activate the Serverpod command-line interface globally with Dart and verify the installed version.',
    tasks: [
      {
        id: 's2-activate',
        label: 'Activate serverpod_cli globally via Dart',
        detail: 'Run dart pub global activate serverpod_cli in any terminal window.',
      },
      {
        id: 's2-version',
        label: 'Verify installation with serverpod version',
        detail: 'If the command is not recognized, add the Dart global pub-cache bin directory to your PATH.',
        link: {
          text: 'Check Quickstart PATH instructions',
          url: 'http://serverpod.dev/to/hackfusion-quickstart',
        },
      },
    ],
    commands: [
      {
        id: 'cmd-activate-cli',
        label: 'Install Serverpod CLI',
        command: 'dart pub global activate serverpod_cli',
        terminalLabel: 'Terminal',
      },
      {
        id: 'cmd-serverpod-version',
        label: 'Confirm CLI is on your PATH',
        command: 'serverpod version',
        terminalLabel: 'Terminal',
      },
    ],
    tip: {
      title: 'Command not found after installing?',
      body: 'Add the Dart global bin folder to your shell PATH (for example, ~/.pub-cache/bin on macOS/Linux or %LOCALAPPDATA%\\Pub\\Cache\\bin on Windows), restart your terminal, and run serverpod version again.',
      command: 'export PATH="$PATH:$HOME/.pub-cache/bin"',
      link: {
        text: 'Open Quickstart guide',
        url: 'http://serverpod.dev/to/hackfusion-quickstart',
      },
    },
  },
  {
    id: 'step-3',
    number: '03',
    shortTitle: 'Create Project',
    title: 'Create Your Project',
    phase: 'setup',
    summary:
      'Scaffold a full-stack Serverpod workspace containing your Dart server, auto-generated client, and Flutter app.',
    tasks: [
      {
        id: 's3-create',
        label: 'Run serverpod create {{project}}',
        detail: 'Creates the three linked Dart and Flutter packages in a single project directory.',
      },
      {
        id: 's3-inspect',
        label: 'Inspect the three generated folders',
        detail: 'Review {{project}}_server (backend), {{project}}_client (generated), and {{project}}_flutter (app).',
        link: {
          text: 'Latest commands in Quickstart',
          url: 'http://serverpod.dev/to/hackfusion-quickstart',
        },
      },
    ],
    commands: [
      {
        id: 'cmd-create-project',
        label: 'Scaffold your Serverpod workspace',
        command: 'serverpod create {{project}}',
        note: 'Customize the project name in the left panel to update every command across this guide.',
        terminalLabel: 'Terminal',
      },
    ],
  },
  {
    id: 'step-4',
    number: '04',
    shortTitle: 'Run Locally',
    title: 'Run It Locally',
    phase: 'build',
    summary:
      'Start PostgreSQL and Redis with Docker, boot your Dart server with database migrations, and launch the Flutter client.',
    tasks: [
      {
        id: 's4-cd-server',
        label: 'Open the {{project}}_server directory',
        detail: 'Make sure Docker Desktop is running before starting the local containers.',
      },
      {
        id: 's4-docker-up',
        label: 'Start PostgreSQL and Redis via Docker Compose',
        detail: 'Runs the database and cache services in the background with --build --detach.',
      },
      {
        id: 's4-start-server',
        label: 'Start the Serverpod server with migrations',
        detail: 'Run dart bin/main.dart --apply-migrations in Terminal 1 and keep it running.',
      },
      {
        id: 's4-run-flutter',
        label: 'Launch the Flutter app in a new terminal',
        detail: 'Open {{project}}_flutter in Terminal 2, run flutter run, and verify the sample app responds.',
      },
    ],
    commands: [
      {
        id: 'cmd-run-server',
        label: 'Terminal 1: Start database, Redis, and Serverpod server',
        command:
          'cd {{project}}_server\ndocker compose up --build --detach\ndart bin/main.dart --apply-migrations',
        terminalLabel: 'Terminal 1 · Server',
      },
      {
        id: 'cmd-run-flutter',
        label: 'Terminal 2: Run the Flutter app',
        command: 'cd {{project}}_flutter\nflutter run',
        terminalLabel: 'Terminal 2 · Flutter',
      },
    ],
  },
  {
    id: 'step-5',
    number: '05',
    shortTitle: 'Build Your Idea',
    title: 'Build Your Idea',
    phase: 'build',
    summary:
      'Model your data in YAML, write typed backend endpoints in Dart, regenerate client bindings, and commit to GitHub regularly.',
    tasks: [
      {
        id: 's5-models',
        label: 'Define data models in lib/src/models (.spy.yaml files)',
        detail: 'Describe tables, fields, and serializable objects inside {{project}}_server/lib/src/models/.',
      },
      {
        id: 's5-endpoints',
        label: 'Write backend endpoints in lib/src/endpoints',
        detail: 'Implement server methods that read/write the database and return typed responses.',
      },
      {
        id: 's5-generate',
        label: 'Run serverpod generate after every model or endpoint change',
        detail: 'Keeps {{project}}_client and database protocol definitions synchronized automatically.',
      },
      {
        id: 's5-client',
        label: 'Call endpoints from Flutter using the generated client',
        detail: 'Invoke typed endpoint methods directly from {{project}}_flutter without manual JSON parsing.',
      },
      {
        id: 's5-github',
        label: 'Commit your work to GitHub regularly',
        detail: 'Push working milestones continuously—do not leave integration and commits for the final day.',
      },
    ],
    commands: [
      {
        id: 'cmd-generate',
        label: 'Regenerate server & client code (run inside {{project}}_server)',
        command: 'serverpod generate',
        note: 'Run this every time you add or modify .spy.yaml models or endpoint method signatures.',
        terminalLabel: 'Terminal · {{project}}_server',
      },
    ],
  },
  {
    id: 'step-6',
    number: '06',
    shortTitle: 'Deploy to Cloud',
    title: 'Deploy on Serverpod Cloud',
    phase: 'deploy',
    summary:
      'Publish your Dart backend on Serverpod Cloud using your 30-day free trial, connect your Flutter app, and verify the live deployment.',
    tasks: [
      {
        id: 's6-signup',
        label: 'Sign up on Serverpod Cloud (30-day free trial)',
        detail: 'Open the hackathon console link to activate your free trial account.',
        link: {
          text: 'Open Serverpod Cloud Console',
          url: 'http://serverpod.dev/to/hackfusion-console',
        },
      },
      {
        id: 's6-project',
        label: 'Create a new project in the Serverpod Cloud console',
        detail: 'Follow the project setup prompts to provision your hosted environment.',
      },
      {
        id: 's6-deploy',
        label: 'Deploy your server using console and Quickstart steps',
        detail: 'Follow the deployment instructions provided in the console and Quickstart guide.',
        link: {
          text: 'Deployment instructions in Quickstart',
          url: 'http://serverpod.dev/to/hackfusion-quickstart',
        },
      },
      {
        id: 's6-url',
        label: 'Update your Flutter app to use the deployed server URL',
        detail: 'Point the Serverpod Client instance in {{project}}_flutter to your live cloud endpoint.',
      },
      {
        id: 's6-test',
        label: 'Test the live version end-to-end before submitting',
        detail: 'Verify database reads/writes and key user flows against the deployed URL before your final submission.',
      },
    ],
    commands: [
      {
        id: 'cmd-git-push',
        label: 'Save your final tested changes to GitHub',
        command: 'git add .\ngit commit -m "Deploy ready {{project}} build"\ngit push',
        terminalLabel: 'Terminal',
      },
    ],
  },
];

export const PROJECT_FOLDERS: ProjectFolderSpec[] = [
  {
    suffix: '_server',
    role: 'Dart Backend & Database Protocol',
    editMode: 'You edit this',
    summary: 'Contains your data models (.spy.yaml), backend endpoints, migrations, and Docker Compose config.',
    keyPaths: [
      { path: 'lib/src/models/', purpose: 'Define .spy.yaml data models' },
      { path: 'lib/src/endpoints/', purpose: 'Write Dart backend logic' },
      { path: 'bin/main.dart', purpose: 'Server entrypoint' },
      { path: 'docker-compose.yaml', purpose: 'Local Postgres & Redis' },
    ],
  },
  {
    suffix: '_client',
    role: 'Shared Typed Protocol Client',
    editMode: 'Auto-generated',
    summary: 'Maintained automatically by serverpod generate. Do not edit manually—import it in your Flutter app.',
    keyPaths: [
      { path: 'lib/src/protocol/', purpose: 'Generated Dart model classes & endpoint client stubs' },
    ],
  },
  {
    suffix: '_flutter',
    role: 'Flutter Frontend Application',
    editMode: 'You edit this',
    summary: 'Your mobile, web, or desktop UI calling the backend seamlessly via the generated client.',
    keyPaths: [
      { path: 'lib/main.dart', purpose: 'Configure Client URL & app UI' },
      { path: 'pubspec.yaml', purpose: 'Depends on {{project}}_client' },
    ],
  },
];

export const BUILD_CODE_EXAMPLES: CodeExampleTab[] = [
  {
    id: 'model',
    label: '1. Model (.spy.yaml)',
    filePathTemplate: '{{project}}_server/lib/src/models/idea.spy.yaml',
    language: 'YAML',
    description: 'Define your schema in lib/src/models/. Running serverpod generate turns this into Dart classes and database bindings.',
    codeTemplate: `class: Idea
table: idea
fields:
  title: String
  author: String
  votes: int
  createdAt: DateTime`,
  },
  {
    id: 'endpoint',
    label: '2. Endpoint (Dart)',
    filePathTemplate: '{{project}}_server/lib/src/endpoints/idea_endpoint.dart',
    language: 'Dart',
    description: 'Expose typed server methods inside lib/src/endpoints/. Public methods automatically become callable from Flutter.',
    codeTemplate: `import 'package:serverpod/serverpod.dart';
import '../generated/protocol.dart';

class IdeaEndpoint extends Endpoint {
  Future<List<Idea>> listIdeas(Session session) async {
    return await Idea.db.find(
      session,
      orderBy: (t) => t.createdAt,
      orderDescending: true,
    );
  }
}`,
  },
  {
    id: 'client',
    label: '3. Flutter Client',
    filePathTemplate: '{{project}}_flutter/lib/main.dart',
    language: 'Dart',
    description: 'After running serverpod generate, call your backend endpoint directly with full type safety.',
    codeTemplate: `import 'package:{{project}}_client/{{project}}_client.dart';

// Local development URL (replace with your Serverpod Cloud URL in Step 6)
final client = Client('http://localhost:8080/');

Future<void> loadIdeas() async {
  final ideas = await client.idea.listIdeas();
  print('Loaded \${ideas.length} ideas');
}`,
  },
];
