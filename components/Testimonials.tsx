import { ArrowUpRight } from 'lucide-react'

const pressLinks = [
  {
    title: "MoltBot se proměnil v OpenClaw a spustil Reddit pro chatboty",
    source: "Wired.cz",
    url: "https://www.wired.cz/news-beat/moltbot-se-promenil-v-openclaw-a-spustil-reddit-pro-chatboty"
  },
  {
    title: "Personal AI Agents Like OpenClaw Are a Security Nightmare",
    source: "Cisco",
    url: "https://blogs.cisco.com/ai/personal-ai-agents-like-openclaw-are-a-security-nightmare"
  },
  {
    title: "ClawdBot: AI Agent Testing Limits of Vertical Integration",
    source: "IBM",
    url: "https://www.ibm.com/think/news/clawdbot-ai-agent-testing-limits-vertical-integration"
  },
  {
    title: "What Is ClawdBot, MoltBot, OpenClaw?",
    source: "Fast Company",
    url: "https://www.fastcompany.com/91484506/what-is-clawdbot-moltbot-openclaw"
  },
  {
    title: "ClawdBot Showed Me What the Future of Personal AI Assistants Looks Like",
    source: "MacStories",
    url: "https://www.macstories.net/stories/clawdbot-showed-me-what-the-future-of-personal-ai-assistants-looks-like/"
  }
]

export default function Testimonials() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-xl mx-auto">
        <h2 className="text-base font-semibold text-foreground mb-6 tracking-wide uppercase">
          Co lidé říkají
        </h2>

        <div className="space-y-3">
          {pressLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 border border-border rounded-xl hover:bg-white/5 transition-colors"
            >
              <div>
                <p className="text-base text-foreground">{link.title}</p>
                <p className="text-sm text-muted-foreground">{link.source}</p>
              </div>
              <ArrowUpRight size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
