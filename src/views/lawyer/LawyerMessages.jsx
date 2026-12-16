import { useState, useEffect } from 'react'
import ChatThread from '../../components/ChatThread.jsx'
import { conversations, sendMessage, userToken } from '../../services/support.js'
import { useCollection } from '../../services/useStore.js'
import { clients } from '../../services/clients.js'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon.jsx'

function when(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' }) +
    ', ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function LawyerMessages() {
  useCollection(conversations)
  useCollection(clients)
  const [activeConversation, setActiveConversation] = useState(null)

  // Get conversations that have this lawyer's clients involved
  const myConversations = conversations.all()

  if (activeConversation) {
    return (
      <div className="flex min-h-[60vh] flex-col space-y-4">
        <button
          onClick={() => setActiveConversation(null)}
          className="text-sm font-semibold text-muted hover:text-accent"
        >
          ← Back to conversations
        </button>
        <ChatThread conversationId={activeConversation.id} sender="admin" />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-[24px]">Messages</h1>
        <p className="mt-1 text-muted">Direct messages with clients. Type a message below to get the conversation listed.</p>
      </header>

      {myConversations.length === 0 ? (
        <div className="card p-8 text-center text-muted">
          <Icon name="MessageSquare" size={32} className="mx-auto mb-2" />
          <p>No conversations yet.</p>
          <p className="text-[13px] mt-2">Start by messaging a client from their detail page.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myConversations.map((c) => (
            <Link
              key={c.id}
              onClick={() => setActiveConversation(c)}
              className="card flex items-center gap-3 p-4 transition-shadow hover:shadow-lift"
            >
              <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <Icon name="MessageSquare" size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-heading text-[16px] font-semibold text-ink">{c.subject || 'Message'}</p>
                <p className="text-[13px] text-faint">
                  {c.name} · {when(c.updatedAt)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}