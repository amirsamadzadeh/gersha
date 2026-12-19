"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Lock,
  MessageSquare,
  RotateCcw,
  Send,
} from "lucide-react";
import {
  ticketStatusLabels,
  type AdminTicketItem,
  type TicketStatus,
  type TicketStatusFilter,
} from "@/data/admin-tickets";
import { formatNumber } from "@/lib/format";

interface Props {
  initialTickets: AdminTicketItem[];
}

const statusStyle: Record<TicketStatus, string> = {
  open: "bg-danger/10 text-danger",
  answered: "bg-sage/10 text-sage",
  closed: "bg-surface-muted text-text-secondary",
};

const filters: { key: TicketStatusFilter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "open", label: "باز" },
  { key: "answered", label: "پاسخ داده شده" },
  { key: "closed", label: "بسته شده" },
];

export function TicketsManager({ initialTickets }: Props) {
  const [tickets, setTickets] = useState<AdminTicketItem[]>(initialTickets);
  const [activeFilter, setActiveFilter] = useState<TicketStatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(
    initialTickets[0]?.id ?? null,
  );
  const [replyText, setReplyText] = useState("");

  const counts: Record<TicketStatusFilter, number> = {
    all: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    answered: tickets.filter((t) => t.status === "answered").length,
    closed: tickets.filter((t) => t.status === "closed").length,
  };

  const filtered =
    activeFilter === "all"
      ? tickets
      : tickets.filter((t) => t.status === activeFilter);

  const selectedTicket =
    tickets.find((t) => t.id === selectedId) ?? filtered[0] ?? null;

  const handleSendReply = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!selectedTicket || !trimmed) return;

    const newMessage = {
      id: `m-${Date.now()}`,
      sender: "admin" as const,
      text: trimmed,
      createdAt: "هم‌اکنون",
    };

    // TODO(backend): POST /api/tickets/:id/messages { text: trimmed }
    setTickets((prev) =>
      prev.map((t) =>
        t.id === selectedTicket.id
          ? {
              ...t,
              status: "answered",
              updatedAt: "هم‌اکنون",
              messages: [...t.messages, newMessage],
            }
          : t,
      ),
    );
    setReplyText("");
  };

  const handleToggleClose = (ticket: AdminTicketItem) => {
    const nextStatus: TicketStatus =
      ticket.status === "closed" ? "open" : "closed";

    // TODO(backend): PATCH /api/tickets/:id { status: nextStatus }
    setTickets((prev) =>
      prev.map((t) => (t.id === ticket.id ? { ...t, status: nextStatus } : t)),
    );
  };

  return (
    <div className="space-y-4">
      {/* تب‌های فیلتر */}
      <nav
        aria-label="فیلتر وضعیت تیکت‌ها"
        className="flex flex-wrap gap-2 rounded-lg border border-border-subtle bg-surface-card p-3"
      >
        {filters.map((filter) => {
          const active = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-caption transition-colors duration-state-change ${
                active
                  ? "border-primary bg-soft-tint text-on-soft-tint"
                  : "border-border-subtle text-text-primary hover:border-primary"
              }`}
            >
              {filter.label}
              <span className="tabular-nums text-text-secondary">
                {formatNumber(counts[filter.key])}
              </span>
            </button>
          );
        })}
      </nav>

      {/* نمای دو ستونه: لیست تیکت‌ها + گفت‌وگو */}
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        {/* لیست تیکت‌ها */}
        <section
          aria-label="لیست تیکت‌ها"
          className="overflow-hidden rounded-lg border border-border-subtle bg-surface-card lg:col-span-5 h-fit"
        >
          {filtered.length > 0 ? (
            <ul className="divide-y divide-border-subtle">
              {filtered.map((ticket) => {
                const isSelected = selectedTicket?.id === ticket.id;
                return (
                  <li key={ticket.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(ticket.id)}
                      className={`flex w-full cursor-pointer flex-col gap-1.5 p-4 text-right transition-colors duration-state-change ${
                        isSelected
                          ? "bg-soft-tint/60"
                          : "hover:bg-surface-canvas"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          dir="ltr"
                          className="text-caption font-semibold text-text-secondary tabular-nums"
                        >
                          {ticket.ticketCode}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-caption ${statusStyle[ticket.status]}`}
                        >
                          {ticketStatusLabels[ticket.status]}
                        </span>
                      </div>

                      <p className="truncate text-label-lg text-text-primary">
                        {ticket.subject}
                      </p>

                      <div className="flex items-center justify-between text-caption text-text-secondary">
                        <span>{ticket.customerName}</span>
                        <span className="tabular-nums">{ticket.updatedAt}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-8 text-center text-body-md text-text-secondary">
              تیکتی در این بخش وجود ندارد.
            </div>
          )}
        </section>

        {/* جزئیات و گفت‌وگوی تیکت انتخاب‌شده */}
        <section
          aria-label="گفت‌وگوی تیکت"
          className="flex flex-col rounded-lg border border-border-subtle bg-surface-card lg:col-span-7"
        >
          {selectedTicket ? (
            <>
              {/* هدر تیکت */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-subtle p-4 lg:p-5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-label-lg text-text-primary">
                      {selectedTicket.subject}
                    </h2>
                    {selectedTicket.orderCode && (
                      <span
                        dir="ltr"
                        className="rounded bg-surface-muted px-2 py-0.5 text-caption text-text-secondary tabular-nums"
                      >
                        {selectedTicket.orderCode}
                      </span>
                    )}
                  </div>
                  <p className="text-caption text-text-secondary tabular-nums">
                    {selectedTicket.customerName} •{" "}
                    {selectedTicket.customerPhone}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleClose(selectedTicket)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle px-3 text-caption text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  {selectedTicket.status === "closed" ? (
                    <>
                      <RotateCcw size={14} strokeWidth={1.75} />
                      بازگشایی تیکت
                    </>
                  ) : (
                    <>
                      <Lock size={14} strokeWidth={1.75} />
                      بستن تیکت
                    </>
                  )}
                </button>
              </div>

              {/* پیام‌ها */}
              <div className="flex-1 space-y-3 p-4 lg:p-5 max-h-[420px] overflow-y-auto">
                {selectedTicket.messages.map((msg) => {
                  const isAdmin = msg.sender === "admin";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col gap-1 max-w-[85%] rounded-lg p-3.5 text-body-md ${
                        isAdmin
                          ? "ms-auto bg-soft-tint text-text-primary"
                          : "me-auto border border-border-subtle bg-surface-canvas text-text-primary"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 text-caption text-text-secondary">
                        <span className="font-semibold">
                          {isAdmin
                            ? "پشتیبانی کارگاه"
                            : selectedTicket.customerName}
                        </span>
                        <span className="tabular-nums">{msg.createdAt}</span>
                      </div>
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  );
                })}
              </div>

              {/* فرم ارسال پاسخ */}
              {selectedTicket.status !== "closed" ? (
                <form
                  onSubmit={handleSendReply}
                  className="flex gap-2 border-t border-border-subtle p-4"
                >
                  <input
                    type="text"
                    required
                    placeholder="پاسخ خود را بنویسید..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="h-10 min-w-0 flex-1 rounded-md border border-border-subtle bg-surface-canvas px-3.5 text-body-md text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
                  >
                    <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                    ارسال
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-center gap-2 border-t border-border-subtle p-4 text-caption text-text-secondary">
                  <CheckCircle2 size={16} />
                  <span>
                    این تیکت بسته شده است. برای ارسال پاسخ ابتدا آن را بازگشایی
                    کنید.
                  </span>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 p-12 text-center text-text-secondary">
              <MessageSquare size={28} strokeWidth={1.5} />
              <p className="text-body-md">یک تیکت را برای مشاهده انتخاب کنید</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
