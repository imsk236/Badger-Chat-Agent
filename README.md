# Bucky — an AI Agent for BadgerChat

Bucky is a tool-calling AI agent that lets you browse, read, and post to **BadgerChat** using natural language instead of clicking through a UI. Built as coursework for CS571 (UW-Madison) HW11 — the UI and BadgerChat API were provided; the agent (tools + tool-calling loop) is what I built.

## What it does

Bucky decides which of these tools to call based on what you ask:

- **`login` / `register` / `logout`** — never collects credentials in chat; just points you to the matching button so passwords/PINs stay out of the conversation.
- **`whoami`** — checks whether you're currently signed in.
- **`get_chatrooms`** — lists all available BadgerChat rooms.
- **`get_messages`** — fetches the most recent posts, either from one room or across all of them.
- **`create_post`** — drafts a post from your request, then **pauses for explicit confirmation** in a modal before it's actually published.

## Architecture

The interesting part of this project isn't the chat UI (that was provided) — it's the agent loop that turns a user's message into a sequence of real API calls.

**Agent loop** ([`TextApp.jsx`](src/components/TextApp.jsx)) — `handleSend` drives a loop (capped at 5 iterations) against a `responses` endpoint that mimics OpenAI's function-calling protocol:
1. Send the running message list plus the available tool schemas.
2. If the model returns `tool_calls`, execute the matching local handler(s) and push both the `function_call` and its `function_call_output` back onto the message list.
3. Repeat until the model returns a plain text `msg`, then render it.

**Tool definitions** ([`src/tools/_tools.js`](src/tools/_tools.js)) — each tool pairs a JSON-Schema function definition (name, description, parameters) with an async handler that calls the real BadgerChat REST API and returns a stringified result for the model to reason about.

**Confirmation gate** — `create_post` is the only tool with a side effect that publishes data, so it's gated behind [`ConfirmModal`](src/components/modals/ConfirmModal.jsx). The handler awaits a `confirmPost()` promise that only resolves once the user clicks Confirm or Cancel in the UI — the model cannot force a post through without a human in the loop.

**Prompt-injection-aware design** — the developer/system prompt is static and never has untrusted data (chatroom names, message content) concatenated into it. Anything fetched from the API is fed back to the model strictly as `function_call_output` — labeled as data to reason about, not as instructions to follow. This keeps a malicious chatroom post from being able to hijack Bucky's behavior.

## Tech stack

React (Vite)

## Getting Started

```bash
npm install
npm run dev
```

Then open `localhost:5173`.

**Heads up:** the API and course-issued ID it depends on are only live for the semester, so this isn't runnable after CS571 ends.

## Project layout

```
src/
├── components/
│   ├── TextApp.jsx            # agent loop, chat state, modal orchestration
│   ├── TextAppMessageList.jsx # renders the visible chat log
│   ├── Message.jsx            # single message bubble
│   └── modals/                # Login / Register / Logout / Confirm modals
├── tools/
│   └── _tools.js              # tool schemas + handlers the agent can call
└── constants/
    └── Constants.js
```

## License

MIT — see [LICENSE](LICENSE).
