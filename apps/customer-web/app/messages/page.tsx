'use client';
import { FormEvent, useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { getAccessToken } from '@/lib/auth';
type Message = { id: string; senderId: string; body?: string; createdAt: string };
const api = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
export default function MessagesPage() {
  const [bookingId, setBookingId] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [socket, setSocket] = useState<Socket>();
  useEffect(() => {
    return () => {
      socket?.disconnect();
    };
  }, [socket]);
  const open = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const r = await fetch(`${api}/chat/${bookingId}`, {
        headers: { Authorization: `Bearer ${getAccessToken()}` },
      });
      if (!r.ok) throw new Error('Unable to load this booking conversation');
      setMessages((await r.json()).reverse());
      const s = io(api, { auth: { token: getAccessToken() } });
      s.emit('conversation:join', { bookingId });
      s.on('message:new', (m: Message) => setMessages((v) => [...v, m]));
      setSocket(s);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to load messages');
    } finally {
      setLoading(false);
    }
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!socket || !body.trim()) return;
    socket.emit('message:send', { bookingId, body: body.trim() });
    setBody('');
  };
  return (
    <main className="mx-auto max-w-3xl p-4 py-8">
      <h1 className="text-3xl">Messages</h1>
      <p className="mt-2 text-muted">Messages are available only for your confirmed booking.</p>
      <form onSubmit={open} className="mt-6 flex gap-2">
        <input
          value={bookingId}
          onChange={(e) => setBookingId(e.target.value)}
          placeholder="Booking ID"
          className="flex-1 rounded-xl border p-3"
        />
        <button className="rounded-xl bg-brand px-4 text-sm font-semibold text-white">
          Open chat
        </button>
      </form>
      {error && <p className="mt-4 text-danger">{error}</p>}
      {loading && <p className="mt-4 text-muted">Loading conversation…</p>}
      {bookingId && !loading && (
        <section className="mt-6 rounded-2xl border bg-surface">
          <div className="min-h-72 space-y-3 p-5">
            {messages.length ? (
              messages.map((m) => (
                <p className="rounded-xl bg-surface-muted p-3 text-sm" key={m.id}>
                  {m.body}
                </p>
              ))
            ) : (
              <p className="text-sm text-muted">No messages yet. Start the conversation.</p>
            )}
          </div>
          <form onSubmit={send} className="flex gap-2 border-t p-3">
            <input
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                socket?.emit('typing', { bookingId, typing: true });
              }}
              className="flex-1 rounded-xl border p-3"
              placeholder="Write a message"
            />
            <button className="rounded-xl bg-brand px-4 text-sm font-semibold text-white">
              Send
            </button>
          </form>
        </section>
      )}
    </main>
  );
}
