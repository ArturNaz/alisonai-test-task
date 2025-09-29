# Collaborative Chat Test Task

A React + TypeScript test task demonstrating real-time chat, typing indicators, and message expiration with circular countdown timers.

Focus was on **clean architecture**, **modular hooks**, and **robust real-time synchronization** using broadcast channels.

---

## Libraries & Tools Used

* **React + TypeScript** – type-safe UI and hooks.
* **Tailwind CSS** – utility-first styling for fast and consistent UI.
* **shadcn/ui** – prebuilt components (Buttons, Avatar, Sidebar, etc.) for rapid prototyping.
* **lodash** – utility functions for `throttle` and `debounce` in typing indicators.
* **react-broadcast-sync** – real-time communication between browser tabs via BroadcastChannel API.

---

## Setup Instructions

1. **Clone the repository**:

```bash
git clone https://github.com/ArturNaz/alisonai-test-task.git
cd alisonai-test-task
```

2. **Install dependencies**:

```bash
pnpm install
# or yarn install
# or npm install
```

3. **Run the development server**:

```bash
pnpm dev
# or yarn dev
# or npm run dev
```

---

## Implementation Notes

### Architecture Decisions

1. **Separation of Concerns**

    * I split real-time logic into three modular hooks:

        * `usePresenceBroadcast` → handles user heartbeat and online/offline state.
        * `useTypingBroadcast` → handles typing state with internal throttle/debounce to avoid network spam.
        * `useChatBroadcast` → manages chat messages, expiration, and soft deletion.
    * Each hook operates on its own broadcast channel to minimize message collision and simplify debugging.

2. **Typing Events Optimization**

    * Typing events are throttled to **once per second** and automatically reset after idle (debounced).
    * This ensures minimal network overhead while keeping UI responsive.

3. **Message Expiration**

    * Messages can optionally have an `expiresAt` timestamp.
    * Instead of removing messages, I implemented a **soft-delete pattern** (`deleted: true`) to preserve chronological integrity.
    * Circular countdown implemented as **`CircularCountdown` component** using SVG, fully reusable and decoupled from the message component.

4. **State Synchronization**

    * When a new user joins or reloads, the `state-request`/`state-response` pattern synchronizes current messages, users, and counter state.
    * Deduplication is done using **Map keyed by IDs** to ensure consistent state without duplicates.

---

### Technical Challenges & Trade-offs

* **Debounce vs Throttle:**
  Needed both: throttling for “user is typing” (max once/sec) and debounce for auto-reset after idle.
* **Soft deletion vs removal:**
  Removing messages can break chat order or prevent circular countdowns. Soft deletion keeps timeline consistent.
* **Real-time sync:**
  Decided to send full state on `state-request` to simplify implementation for a test task, at the cost of extra data in larger apps. A production system would likely use a persistent backend with delta updates.
