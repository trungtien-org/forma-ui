/**
 * @registry
 * name="full-chat"
 * type="block"
 * title="FullChat"
 * description="Multi-room Swiss/TUI messaging workspace with live room switcher, slash command handling, and message composition."
 * dependencies=""
 * registryDependencies="forma-provider"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useForma } from "../provider/FormaProvider";

export interface ChatRoom {
  id: string;
  name: string;
  unread?: number;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  sender: string;
  role: "user" | "agent" | "system";
  time: string;
  body: string;
}

export interface FullChatProps extends React.HTMLAttributes<HTMLDivElement> {
  rooms?: ChatRoom[];
  initialMessages?: ChatMessage[];
}

const DEFAULT_ROOMS: ChatRoom[] = [
  { id: "ops", name: "#ops-dispatch", unread: 2 },
  { id: "design", name: "#swiss-grid", unread: 0 },
  { id: "agents", name: "#mcp-agents", unread: 1 },
];

const DEFAULT_MESSAGES: ChatMessage[] = [
  { id: "m1", roomId: "ops", sender: "DISPATCH", role: "system", time: "14:05", body: "Channel connected to ZÜRICH-HB telemetry feed." },
  { id: "m2", roomId: "ops", sender: "FORMA-BOT", role: "agent", time: "14:06", body: "SplitFlapBoard synced across 4 terminals. Type /status for diagnostics." },
  { id: "m3", roomId: "design", sender: "MÜLLER", role: "agent", time: "14:01", body: "12-column raster locked at 4px baseline unit." },
  { id: "m4", roomId: "agents", sender: "MCP-HOST", role: "agent", time: "14:04", body: "Stdio MCP server active with 104 registry items." },
];

export function FullChat({
  rooms = DEFAULT_ROOMS,
  initialMessages = DEFAULT_MESSAGES,
  className,
  ...props
}: FullChatProps) {
  const { playSound } = useForma();
  const [activeRoom, setActiveRoom] = React.useState(rooms[0]?.id ?? "ops");
  const [messages, setMessages] = React.useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = React.useState("");

  const visible = messages.filter((m) => m.roomId === activeRoom);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    playSound("keyClick");
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      roomId: activeRoom,
      sender: "YOU",
      role: "user",
      time,
      body: text,
    };

    const next = [...messages, userMsg];
    if (text === "/status") {
      next.push({
        id: `a-${Date.now() + 1}`,
        roomId: activeRoom,
        sender: "FORMA-BOT",
        role: "agent",
        time,
        body: "STATUS: OK · 5 movements active · 0 registry errors.",
      });
    } else if (text === "/help") {
      next.push({
        id: `a-${Date.now() + 1}`,
        roomId: activeRoom,
        sender: "FORMA-BOT",
        role: "system",
        time,
        body: "Available slash commands: /status, /help",
      });
    }
    setMessages(next);
    setDraft("");
  };

  return (
    <div
      className={cn(
        "forma-frame grid grid-cols-1 sm:grid-cols-12 overflow-hidden bg-[var(--forma-surface)]",
        className,
      )}
      {...props}
    >
      <aside className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-[var(--forma-border)] bg-[var(--forma-surface-alt)] flex flex-col">
        <div className="forma-mono border-b border-[var(--forma-border)] px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--forma-muted)]">
          CHANNELS ({rooms.length})
        </div>
        <div className="flex sm:flex-col overflow-x-auto">
          {rooms.map((room) => {
            const isAct = room.id === activeRoom;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  playSound("keyClick");
                  setActiveRoom(room.id);
                }}
                className={cn(
                  "forma-mono flex cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-bold shrink-0",
                  isAct
                    ? "bg-[var(--forma-fg)] text-[var(--forma-bg)]"
                    : "text-[var(--forma-fg)] hover:bg-[var(--forma-surface)]",
                )}
              >
                <span>{room.name}</span>
                {room.unread ? (
                  <span className="bg-[var(--forma-accent)] px-1.5 py-0.5 text-[11px] text-[var(--forma-accent-fg)]">
                    {room.unread}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </aside>

      <div className="sm:col-span-8 flex flex-col min-h-[260px]">
        <div className="forma-mono flex items-center justify-between border-b border-[var(--forma-border)] px-3 py-2 text-[11px] font-bold uppercase">
          <span>{rooms.find((r) => r.id === activeRoom)?.name ?? activeRoom}</span>
          <span className="text-[11px] text-[var(--forma-muted)]">
            {visible.length} MSGS
          </span>
        </div>

        <div className="flex-1 flex flex-col gap-2.5 p-3 overflow-y-auto max-h-[220px]">
          {visible.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "border px-3 py-2 text-xs",
                msg.role === "user"
                  ? "ml-6 border-[var(--forma-accent)] bg-[var(--forma-surface-alt)]"
                  : "mr-6 border-[var(--forma-border-subtle)] bg-[var(--forma-bg)]",
              )}
            >
              <div className="forma-mono mb-1 flex items-center justify-between text-[11px]">
                <span className="font-bold text-[var(--forma-accent)]">
                  {msg.sender}
                </span>
                <span className="forma-tabular text-[var(--forma-muted)]">
                  {msg.time}
                </span>
              </div>
              <p className="text-[var(--forma-fg)] leading-relaxed">{msg.body}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={sendMessage}
          className="flex border-t border-[var(--forma-border)] bg-[var(--forma-surface-alt)]"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message or /status…"
            className="forma-mono flex-1 bg-transparent px-3 py-2 text-base sm:text-sm text-[var(--forma-fg)] placeholder:text-[var(--forma-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forma-focus-ring)]"
          />
          <button
            type="submit"
            className="forma-mono cursor-pointer border-l border-[var(--forma-border)] bg-[var(--forma-accent)] px-4 text-xs font-bold uppercase text-[var(--forma-accent-fg)]"
          >
            SEND ↵
          </button>
        </form>
      </div>
    </div>
  );
}
