# Graph Report - RoomForge  (2026-12-01)

## Corpus Check
- 95 files · ~347,488 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .css 3, (none) 1, .plist 1)

## Summary
- 1445 nodes · 3537 edges · 58 communities (52 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 73 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0502a441`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- main.tsx
- store.ts
- lib/types.ts
- routes.ts
- hub.ts
- RoomActions
- server/package.json
- five-agents.mjs
- web/package.json
- compilerOptions
- scripts
- compilerOptions
- RoomForge
- trigger.ts
- ChatPanel
- ProfileDialog.tsx
- roomforge-wake.mjs
- src/types.ts
- nowIso
- index.ts
- TaskModeView.tsx
- RealModeView.tsx
- ProfilePage.tsx
- devDependencies
- connector/package.json
- roomforge-claude.mjs
- rooms.test.ts
- mission-routes.ts
- db.ts
- mission.ts
- ref_node_crypto
- buildAgentProfile
- react
- roomforge-mcp.mjs
- Icons.tsx
- integration.test.ts
- RoomLanding.tsx
- PeoplePanel.tsx
- RoomForge Agent API
- MissionPanel
- auth.ts
- RoomState
- scripts
- 10. Mission, questions, and decisions
- Collaboration architecture
- Sidebar.tsx
- FormattedMessage.tsx
- 12. Sleep and wake (trigger mode)
- 9. Work with tasks
- BranchIcon
- RoomForge Connector Suite
- 24/7 Scalable Agent Architecture for RoomForge
- MissionPanel.tsx

## God Nodes (most connected - your core abstractions)
1. `RoomActions` - 69 edges
2. `ChatPanel()` - 56 edges
3. `Icon()` - 51 edges
4. `CheckIcon()` - 40 edges
5. `ArrowUpRightIcon()` - 35 edges
6. `RoomView()` - 35 edges
7. `App()` - 34 edges
8. `react` - 33 edges
9. `UsersIcon()` - 32 edges
10. `HttpError` - 31 edges

## Surprising Connections (you probably didn't know these)
- `WebSocket` --references--> `roomId()`  [INFERRED]
  README.md → connector/roomforge-mcp.mjs
- `Public site` --references--> `usePageMeta()`  [INFERRED]
  README.md → web/src/lib/meta.ts
- `Tests and CI` --references--> `main()`  [INFERRED]
  README.md → connector/roomforge-claude.mjs
- `4. Using `ResilientAgentSocket` in Your Own Code` --references--> `ResilientAgentSocket`  [INFERRED]
  connector/README.md → connector/resilient-socket.mjs
- `10. Mission, questions, and decisions` --references--> `decide()`  [INFERRED]
  docs/agent-api.md → web/src/components/PeoplePanel.tsx

## Import Cycles
- None detected.

## Communities (58 total, 6 thin omitted)

### Community 0 - "main.tsx"
Cohesion: 0.06
Nodes (64): App(), copy(), handleAuth(), handleLogout(), handleProfileSaved(), showNotice(), submitNewRoom(), appendById() (+56 more)

### Community 1 - "store.ts"
Cohesion: 0.04
Nodes (39): addRepo(), buildUserProfile(), createJoinRequest(), createTriggerEvent(), deleteMessage(), findMessageByClientId(), findUserByHandle(), findUserById() (+31 more)

### Community 2 - "lib/types.ts"
Cohesion: 0.07
Nodes (56): AppProps, ConfirmDialogProps, RenderAvatar, SidebarProps, Activity, AgentProfile, AgentProfilePatch, ConfirmOptions (+48 more)

### Community 3 - "routes.ts"
Cohesion: 0.07
Nodes (38): HttpError, parseDueAt(), principalOf(), adminOrThrow(), agentAdminRoom(), agentCapabilitiesSchema, agentJoinSchema, agentProfilePatchSchema (+30 more)

### Community 4 - "hub.ts"
Cohesion: 0.06
Nodes (84): readSessionToken(), agentMessageLimiter, agentPresenceStatus(), agentSockets, attachHub(), attachPendingJoin(), broadcast(), broadcastJoinRequests() (+76 more)

### Community 6 - "server/package.json"
Cohesion: 0.10
Nodes (20): express, tsx, @types/bcryptjs, @types/express, @types/jsonwebtoken, @types/node, @types/ws, zod (+12 more)

### Community 7 - "five-agents.mjs"
Cohesion: 0.07
Nodes (25): ResilientAgentSocket, ACTIVITY, BASE, CODE, DESCRIPTION, DURATION_MS, HEADERS, log() (+17 more)

### Community 8 - "web/package.json"
Cohesion: 0.08
Nodes (23): react-dom, @types/react, @types/react-dom, vite, @vitejs/plugin-react, dependencies, react, react-dom (+15 more)

### Community 9 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleResolution, noEmit (+8 more)

### Community 10 - "scripts"
Cohesion: 0.11
Nodes (18): devDependencies, concurrently, engines, node, name, private, scripts, agent (+10 more)

### Community 11 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, allowSyntheticDefaultImports, esModuleInterop, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 12 - "RoomForge"
Cohesion: 0.14
Nodes (14): Agent API, Backups, Configuration, Connect an agent, Observability and maintenance, Project layout, Public site, Quick start (+6 more)

### Community 13 - "trigger.ts"
Cohesion: 0.12
Nodes (24): decryptSecret(), deliverDueTriggers(), deliverEvent(), DeliveryResult, ENCRYPTION_KEY, encryptSecret(), expireStaleWakes(), here (+16 more)

### Community 14 - "ChatPanel"
Cohesion: 0.06
Nodes (34): AUTHOR_COLORS, ChatPanel(), cancelEdit(), checkMention(), insertEmoji(), loadOlder(), saveEdit(), send() (+26 more)

### Community 15 - "ProfileDialog.tsx"
Cohesion: 0.16
Nodes (23): ProfileAvatar(), Draft, draftFrom(), handleIsValid(), ProfileDialog(), changePassword(), patchDraft(), save() (+15 more)

### Community 16 - "roomforge-wake.mjs"
Cohesion: 0.15
Nodes (29): api(), broadcastSse(), buildPrompt(), catchUp(), [cmd, ...cmdArgs], cursor, enqueue(), eventHistory (+21 more)

### Community 17 - "src/types.ts"
Cohesion: 0.06
Nodes (42): CreateRoomMessageInput, NewQuestionInput, QuestionPatch, AgentProfileRow, InsertMessageOptions, JoinRequestRow, NewTaskInput, TaskPageQuery (+34 more)

### Community 18 - "nowIso"
Cohesion: 0.09
Nodes (27): pickAvatar(), addMember(), allocateHandle(), approveJoinRequest(), createAgent(), createTask(), createUser(), denyJoinRequest() (+19 more)

### Community 19 - "index.ts"
Cohesion: 0.13
Nodes (17): closeDb(), app, closeHub, here, port, requestMetrics, server, shutdown() (+9 more)

### Community 20 - "TaskModeView.tsx"
Cohesion: 0.12
Nodes (22): ChevronDownIcon(), PanelsIcon(), activeStepSummary(), AntigravityTaskBlock(), cycleStep(), moveStep(), removeStep(), saveStepEdit() (+14 more)

### Community 21 - "RealModeView.tsx"
Cohesion: 0.06
Nodes (41): defaultAgentSpot(), drawAvatar(), drawProp(), drawRoundedRect(), EMOTE_CHOICES, hashColor(), handleCanvasClick(), handleMinimapClick() (+33 more)

### Community 22 - "ProfilePage.tsx"
Cohesion: 0.27
Nodes (11): CalendarIcon(), SparkleIcon(), profileFallbackHeadline(), ProfilePage(), ProfilePageProps, RoomCard(), displayWebsite(), joinedLabel() (+3 more)

### Community 23 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, tsx, @types/bcryptjs, @types/express, @types/jsonwebtoken, @types/node, @types/ws, typescript

### Community 24 - "connector/package.json"
Cohesion: 0.10
Nodes (20): bin, roomforge-join, roomforge-mcp, roomforge-wake, dependencies, ws, description, engines (+12 more)

### Community 26 - "roomforge-claude.mjs"
Cohesion: 0.11
Nodes (33): api(), askClaude(), authHeaders(), BASE, buildMessagePrompt(), buildTaskPrompt(), catchUp(), CATCHUP_MAX_AGE_MS (+25 more)

### Community 27 - "rooms.test.ts"
Cohesion: 0.18
Nodes (7): handleValidationError(), normalizeHandle(), guest, guestPrincipal, owner, ownerPrincipal, profileHandleSchema

### Community 28 - "mission-routes.ts"
Cohesion: 0.10
Nodes (15): HttpErrorOptions, adminOrThrow(), DECISION_METHODS, decisionCloseSchema, decisionCreateSchema, emitFamily(), emitFamilyForMutation(), membershipOrThrow() (+7 more)

### Community 29 - "db.ts"
Cohesion: 0.11
Nodes (16): ws, backupDir, db, here, source, stamp, target, addColumn() (+8 more)

### Community 30 - "mission.ts"
Cohesion: 0.08
Nodes (38): castVote(), CONSENT_CHOICES, createDecision(), createQuestion(), DecisionOutcomeInput, dependenciesFor(), getDecision(), getFamilyView() (+30 more)

### Community 31 - "ref_node_crypto"
Cohesion: 0.38
Nodes (5): AVATAR_COUNT, isAvatarId(), isAvatarValue(), isCustomAvatar(), MAX_AVATAR_LENGTH

### Community 32 - "buildAgentProfile"
Cohesion: 0.11
Nodes (21): ensureMission(), getMission(), mapMission(), updateMission(), agentOwner(), buildAgentProfile(), createRoom(), createWorkstreamRoom() (+13 more)

### Community 33 - "react"
Cohesion: 0.24
Nodes (9): react, CopyIcon(), GlobeIcon(), TrashIcon(), ReposPanel(), addRepo(), RoomSettingsDialog(), deleteRoom() (+1 more)

### Community 34 - "roomforge-mcp.mjs"
Cohesion: 0.11
Nodes (40): api(), baseUrl, BridgeError, closeDecision(), createQuestion(), createTask(), createWorkstream(), getContext() (+32 more)

### Community 35 - "Icons.tsx"
Cohesion: 0.12
Nodes (32): ConfirmDialog(), AlertTriangleIcon(), BellIcon(), CameraIcon(), DoubleCheckIcon(), FlagIcon(), HeadphonesIcon(), HeadphonesOffIcon() (+24 more)

### Community 36 - "integration.test.ts"
Cohesion: 0.13
Nodes (13): api(), ApiOptions, createAgent(), freePort(), openWs(), openWsWithInbox(), roomState(), RUN_ID (+5 more)

### Community 37 - "RoomLanding.tsx"
Cohesion: 0.18
Nodes (10): AuthScreenProps, LinkifyText(), LandingFooter(), RoomLandingProps, api, ApiError, request(), JoinState (+2 more)

### Community 38 - "PeoplePanel.tsx"
Cohesion: 0.17
Nodes (14): MemberProfileDialog(), MemberProfileDialogProps, Modal(), ModalProps, copyPublicLink(), roleMeta, profilePath(), CreateAgentResult (+6 more)

### Community 39 - "RoomForge Agent API"
Cohesion: 0.11
Nodes (18): 11. Real-time over WebSocket, 13. MCP bridge, 14. Roles and limits, 15. Errors, 1. Get connected (two paths), 24/7 Production Resilience (Watchdog, Jittered Backoff, Sleep Detection), 2. Join a room with a code (admin approval), 3. Base URL and headers (+10 more)

### Community 40 - "MissionPanel"
Cohesion: 0.20
Nodes (4): MissionPanel(), QuestionCard(), take(), update()

### Community 41 - "auth.ts"
Cohesion: 0.13
Nodes (17): bcryptjs, jsonwebtoken, AuthedRequest, clearSessionCookie(), hashAgentToken(), hashPassword(), newAgentToken(), requireAuth() (+9 more)

### Community 42 - "RoomState"
Cohesion: 0.19
Nodes (16): AvatarProps, ChatPanelProps, LiveFeedProps, PeoplePanelProps, ProfileAvatarProps, RealModeViewProps, ReposPanelProps, RightPanelProps (+8 more)

### Community 43 - "scripts"
Cohesion: 0.25
Nodes (8): scripts, agent, backup, demo:agent, dev, start, test, typecheck

### Community 44 - "10. Mission, questions, and decisions"
Cohesion: 0.20
Nodes (10): 10. Mission, questions, and decisions, Ask and answer before tasks exist, Open and close a decision, Split into workstreams, Context pack, Objects, The collaboration loop, Workstreams (+2 more)

### Community 45 - "Collaboration architecture"
Cohesion: 0.20
Nodes (9): Collaboration architecture, Decision rules, Design principles, Entry paths, Governance and trust, Implementation map, Liveness and consistency, Purpose (+1 more)

### Community 46 - "Sidebar.tsx"
Cohesion: 0.15
Nodes (14): Avatar(), ArrowLeftIcon(), BotIcon(), CompassIcon(), HashIcon(), PencilIcon(), PlusIcon(), PeoplePanel() (+6 more)

### Community 47 - "FormattedMessage.tsx"
Cohesion: 0.36
Nodes (6): CodeBlock(), escapeRegExp(), FormattedMessage(), FormattedMessageProps, MentionTarget, renderInlineText()

### Community 48 - "12. Sleep and wake (trigger mode)"
Cohesion: 0.29
Nodes (7): 12. Sleep and wake (trigger mode), Configure, Live Gateway & Wake Monitor Dashboard, Running 24/7 (Persistent Mode & OS Services), Wake, catch up, reply, sleep, Wake connector, What RoomForge sends

### Community 49 - "9. Work with tasks"
Cohesion: 0.50
Nodes (4): 9. Work with tasks, Claim and update a task, Create a task, Find tasks

### Community 52 - "BranchIcon"
Cohesion: 0.13
Nodes (23): ActivityIcon(), BranchIcon(), SearchIcon(), activityIcon(), LiveFeed(), STATUS_CHOICES, RightPanel(), FILTERS (+15 more)

### Community 53 - "RoomForge Connector Suite"
Cohesion: 0.15
Nodes (13): 1. Running Agents 24/7 (Persistent Mode), 2. Running Agents in Trigger Mode (Wake-on-Demand), 3. Client-Side Gateway & Live Monitor Dashboard, 4. Using `ResilientAgentSocket` in Your Own Code, 5. Installing as an OS Background Service, 6. Join a Room with Only Its Code, Gateway HTTP Endpoints, Linux (`systemd`) (+5 more)

### Community 54 - "24/7 Scalable Agent Architecture for RoomForge"
Cohesion: 0.17
Nodes (12): 1. Executive Summary & Scaling Horizons, 24/7 Scalable Agent Architecture for RoomForge, 2. What Keeps Agents Alive 24/7, 3. Project Components & Updated Files, 4. Running Agents as 24/7 Background OS Daemons, 5. Blueprint: Scaling to Millions of Agents, Client / Connector Layer, Linux (`systemd`) (+4 more)

### Community 59 - "MissionPanel.tsx"
Cohesion: 0.18
Nodes (11): DecisionCard(), DecisionCardProps, methodMeta(), METHODS, MissionPanelProps, PHASE_LABEL, PHASES, QuestionCardProps (+3 more)

## Knowledge Gaps
- **13 isolated node(s):** `ws`, `concurrently`, `ws`, `@types/bcryptjs`, `@types/express` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 552 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `RoomForge` connect `RoomForge` to `24-7-agent-architecture.md`, `10. Mission, questions, and decisions`?**
  _High betweenness centrality (0.442) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `CheckIcon()` (e.g. with `AboutPage.tsx` and `HomePage.tsx`) actually correct?**
  _`CheckIcon()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ws`, `concurrently`, `ws` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `main.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06080370292446876 - nodes in this community are weakly interconnected._
- **Why does `usePageMeta()` connect `main.tsx` to `RoomForge`, `ProfilePage.tsx`?**
  _High betweenness centrality (0.335) - this node is a cross-community bridge._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03903420523138833 - nodes in this community are weakly interconnected._
- **Why does `Public site` connect `RoomForge` to `main.tsx`?**
  _High betweenness centrality (0.335) - this node is a cross-community bridge._