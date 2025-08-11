"use client"

import { useEffect, useState } from "react"
import { Star, Shield, Zap, Users, MessageCircle, Menu, X, ExternalLink, Play, Check } from "lucide-react"

const PHONE_PLACEHOLDER = "+9779807057036"

const Nav = ({ route, setRoute }) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const links = [
    ["Home", "#home"],
    ["Panels", "#panels"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ]

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "backdrop-blur-xl bg-black/80 border-b border-purple-500/20" : "backdrop-blur-sm bg-black/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-600 flex items-center justify-center shadow-2xl shadow-purple-500/25">
              <Star className="w-6 h-6 text-white" fill="white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-white font-bold text-xl tracking-wide bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              RENJO XIT
            </h1>
            <p className="text-xs text-purple-300 -mt-1 font-medium">Premium Gaming Solutions</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={(e) => {
                e.preventDefault()
                setRoute(href.replace("#", ""))
              }}
              className={`text-sm font-medium transition-all duration-200 relative group ${
                route === href.replace("#", "") ? "text-white" : "text-gray-300 hover:text-white"
              }`}
            >
              {name}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-200 ${
                  route === href.replace("#", "") ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></span>
            </a>
          ))}
          <a
            className="ml-4 inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-black font-semibold px-6 py-3 rounded-2xl transition-all duration-200 transform hover:scale-105 shadow-lg shadow-green-500/25"
            href={`https://wa.me/${PHONE_PLACEHOLDER.replace("+", "")}?text=${encodeURIComponent("I'm interested in your gaming panels!")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>

        <div className="md:hidden">
          <MobileMenu setRoute={setRoute} />
        </div>
      </div>
    </nav>
  )
}

const MobileMenu = ({ setRoute }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-3 rounded-xl bg-gray-900/60 border border-gray-700 text-gray-200 hover:bg-gray-800/60 transition-colors"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-56 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-2xl p-4 shadow-2xl">
          <div className="space-y-3">
            {["home", "panels", "about", "contact"].map((item) => (
              <a
                key={item}
                onClick={() => {
                  setRoute(item)
                  setOpen(false)
                }}
                className="block py-3 px-4 text-sm text-gray-200 hover:text-white hover:bg-gray-800/50 rounded-xl cursor-pointer transition-all capitalize"
              >
                {item}
              </a>
            ))}
            <a
              className="block py-3 px-4 mt-4 bg-gradient-to-r from-green-500 to-emerald-500 text-black rounded-xl text-center font-semibold"
              href={`https://wa.me/${PHONE_PLACEHOLDER.replace("+", "")}?text=I'm interested`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

const Hero = ({ setRoute }) => (
  <section className="min-h-screen flex items-center pt-20 relative overflow-hidden" id="home">
    {/* Animated background elements */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm text-purple-300 font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Trusted by 2800+ Gamers
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Streamer Proof
              </span>
              <br />
              <span className="text-white">Gaming Panels</span>
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
              Premium gaming panels designed for streamers and competitive players.
              <span className="text-purple-300 font-semibold"> Undetectable, reliable, and performance-focused.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setRoute("panels")}
              className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-2xl shadow-purple-500/25"
            >
              <span className="flex items-center gap-2">
                View Panels
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button
              onClick={() => setRoute("about")}
              className="px-8 py-4 border-2 border-gray-700 hover:border-purple-500 rounded-2xl text-lg font-semibold text-gray-300 hover:text-white transition-all duration-200 hover:bg-purple-500/10"
            >
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <Stat icon={<Users className="w-6 h-6" />} label="Active Users" value="2,845" />
            <Stat icon={<Star className="w-6 h-6" />} label="Rating" value="9.4/10" />
            <Stat icon={<Zap className="w-6 h-6" />} label="Response" value="< 1hr" />
          </div>
        </div>

        <div className="relative">
          <div className="relative bg-gradient-to-br from-gray-900/80 via-gray-800/60 to-transparent border border-gray-700/50 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl"></div>

            <div className="relative bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl p-6 border border-purple-500/30">
              <div className="bg-gray-900/90 rounded-xl p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">Fluorite Free Fire</h3>
                    <p className="text-purple-300 text-sm">Premium Gaming Panel</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {["Advanced Aimbot", "ESP Wallhack", "120 FPS Unlock", "Stream Safe"].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-3xl font-black text-white">$50</div>
                    <div className="text-sm text-gray-400">One-time payment</div>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={`https://wa.me/${PHONE_PLACEHOLDER.replace("+", "")}?text=${encodeURIComponent("I want the Fluorite Free Fire panel - please send details")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 rounded-xl text-black font-bold transition-all transform hover:scale-105"
                    >
                      Buy Now
                    </a>
                    <button className="px-4 py-3 border border-gray-600 hover:border-purple-500 rounded-xl text-gray-300 hover:text-white transition-all">
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  {["Aimbot", "ESP", "Stream Safe"].map((tag, i) => (
                    <div
                      key={i}
                      className="py-2 px-3 bg-gray-800/50 border border-gray-700 rounded-lg text-xs text-gray-300"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 -right-4 transform rotate-3">
            <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-bold rounded-xl shadow-lg">
              🔥 Best Seller
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

const Stat = ({ icon, label, value }) => (
  <div className="bg-gray-900/60 border border-gray-700/50 p-4 rounded-2xl text-center backdrop-blur-sm hover:bg-gray-800/60 transition-all">
    <div className="flex justify-center mb-2 text-purple-400">{icon}</div>
    <div className="text-sm text-gray-400 mb-1">{label}</div>
    <div className="text-xl font-bold text-white">{value}</div>
  </div>
)

const Panels = () => {
  const sampleFiles = [
    {
      id: 1,
      name: "iMazing iOS Panel",
      price: "$18",
      tags: ["NECK", "BODY", "DRAG"],
      desc: "Professional iOS injection tool requiring PC/laptop for iPhone deployment",
      popular: false,
      icon: <Shield className="w-6 h-6" />,
    },
    {
      id: 2,
      name: "PUBG Universal Panel",
      price: "$29",
      tags: ["IPHONE", "ANDROID"],
      desc: "Cross-platform PUBG enhancement available for both iOS and Android devices",
      popular: true,
      icon: <Zap className="w-6 h-6" />,
    },
    {
      id: 3,
      name: "Android Aimbot Pro",
      price: "$20",
      tags: ["AIMBOT", "AIMKILL"],
      desc: "Premium Android aimbot solution - perfect for competitive rank pushing",
      popular: false,
      icon: <Star className="w-6 h-6" />,
    },
    {
      id: 4,
      name: "Custom Sensitivity",
      price: "RS350",
      tags: ["IPHONE", "ANDROID"],
      desc: "Exclusive sensitivity configurations - currently available for Nepali clients only",
      popular: false,
      icon: <Users className="w-6 h-6" />,
    },
    {
      id: 5,
      name: "eSign Certificate",
      price: "$15",
      tags: ["1 YEAR", "WARRANTY"],
      desc: "Professional signing certificate with extended benefits and hack compatibility",
      popular: false,
      icon: <Shield className="w-6 h-6" />,
    },
    {
      id: 6,
      name: "iPhone Aimbot Elite",
      price: "$50",
      tags: ["AIMBOT", "ESP"],
      desc: "Premium iOS aimbot solution - our flagship product with advanced features",
      popular: true,
      icon: <Star className="w-6 h-6" />,
    },
  ]

  return (
    <section className="py-20 relative" id="panels">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Premium Gaming{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Panels</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hand-crafted panels for streamers and competitive gamers. Monthly subscriptions with instant WhatsApp
            support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sampleFiles.map((panel) => (
            <div
              key={panel.id}
              className="group relative bg-gradient-to-br from-gray-900/80 to-gray-800/40 border border-gray-700/50 rounded-3xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm"
            >
              {panel.popular && (
                <div className="absolute -top-3 left-6 px-4 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-black text-xs font-bold rounded-full">
                  POPULAR
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center text-purple-400">
                    {panel.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg group-hover:text-purple-300 transition-colors">
                      {panel.name}
                    </h3>
                    <div className="text-2xl font-black text-white mt-1">{panel.price}</div>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-sm mb-6 leading-relaxed">{panel.desc}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {panel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-gray-800/60 border border-gray-600 rounded-full text-purple-300 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={`https://wa.me/${PHONE_PLACEHOLDER.replace("+", "")}?text=${encodeURIComponent(`I want to buy ${panel.name} for ${panel.price}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 rounded-xl text-black font-bold text-center transition-all transform hover:scale-105"
                >
                  Buy Now
                </a>
                <button className="px-4 py-3 border border-gray-600 hover:border-purple-500 rounded-xl text-gray-300 hover:text-white transition-all">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <FeedbackGrid />
      </div>
    </section>
  )
}

const About = () => (
  <section className="py-20 relative" id="about">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
          About{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">RENJO XIT</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          We specialize in creating premium gaming solutions for streamers, content creators, and competitive gamers.
          Our focus is on delivering undetectable, high-performance tools with direct WhatsApp support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: <Zap className="w-8 h-8" />,
            title: "Lightning Fast",
            desc: "Instant WhatsApp responses and same-day delivery for most gaming panels and tools.",
          },
          {
            icon: <Shield className="w-8 h-8" />,
            title: "Pro Quality",
            desc: "Engineered for performance, reliability, and stream-safe operation with regular updates.",
          },
          {
            icon: <MessageCircle className="w-8 h-8" />,
            title: "Direct Support",
            desc: "Personal chat with developers, custom modifications, and comprehensive setup assistance.",
          },
        ].map((feature, i) => (
          <div
            key={i}
            className="group bg-gradient-to-br from-gray-900/80 to-gray-800/40 border border-gray-700/50 p-8 rounded-3xl hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 backdrop-blur-sm"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
              {feature.title}
            </h3>
            <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const Contact = () => (
  <section className="py-20 relative" id="contact">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">
        Get In <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Touch</span>
      </h2>
      <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
        Skip the checkout process. Message us directly on WhatsApp for instant support, custom requests, and immediate
        assistance.
      </p>

      <div className="mb-12">
        <a
          href={`https://wa.me/${PHONE_PLACEHOLDER.replace("+", "")}?text=${encodeURIComponent("Hi! I'm interested in your gaming panels and need assistance.")}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 px-8 py-4 rounded-2xl font-bold text-black text-lg transition-all transform hover:scale-105 shadow-2xl shadow-green-500/25"
        >
          <MessageCircle className="w-6 h-6" />
          Start WhatsApp Chat
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 border border-gray-700/50 rounded-3xl p-8 backdrop-blur-sm">
        <h4 className="text-white font-bold text-xl mb-6">Frequently Asked Questions</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {[
            {
              q: "How quickly will I receive my panel?",
              a: "Most panels are delivered within 2-4 hours after payment confirmation via WhatsApp.",
            },
            {
              q: "Can I request custom modifications?",
              a: "Message us with your specific requirements and budget for custom solutions.",
            },
            {
              q: "Are the panels safe for streaming?",
              a: "Yes, all our panels are designed to be completely undetectable during live streams.",
            },
            {
              q: "What payment methods do you accept?",
              a: "We accept various payment methods. Contact us on WhatsApp for available options.",
            },
          ].map((faq, i) => (
            <div key={i} className="space-y-2">
              <p className="text-white font-semibold">{faq.q}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

const FeedbackGrid = () => {
  const feedbacks = [
    {
      name: "Alex Chen",
      text: "Incredible panels! The stream-safe features work flawlessly and support is lightning fast.",
      role: "Twitch Streamer",
      rating: 5,
    },
    {
      name: "Susmita K.",
      text: "Perfect setup guidance and the panels perform exactly as advertised. Highly recommended!",
      role: "Pro Gamer",
      rating: 5,
    },
    {
      name: "Rohan M.",
      text: "Best investment for competitive gaming. The stream-proof technology is game-changing.",
      role: "Content Creator",
      rating: 5,
    },
  ]

  return (
    <div className="mt-20">
      <h3 className="text-3xl font-bold text-white text-center mb-12">What Gamers Say</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {feedbacks.map((feedback, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-gray-900/80 to-gray-800/40 border border-gray-700/50 p-6 rounded-3xl backdrop-blur-sm hover:border-purple-500/50 transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                {feedback.name[0]}
              </div>
              <div>
                <div className="text-white font-bold">{feedback.name}</div>
                <div className="text-sm text-purple-300">{feedback.role}</div>
                <div className="flex gap-1 mt-1">
                  {[...Array(feedback.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">"{feedback.text}"</p>
          </div>
        ))}
      </div>
    </div>
  )
}

const Footer = () => (
  <footer className="mt-20 border-t border-gray-800 pt-12 pb-8">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <Star className="w-5 h-5 text-white" fill="white" />
          </div>
          <div>
            <div className="text-white font-bold">RENJO XIT</div>
            <div className="text-sm text-gray-400">© {new Date().getFullYear()} All rights reserved</div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <a className="text-sm text-gray-400 hover:text-white transition-colors" href="#">
            Terms of Service
          </a>
          <a className="text-sm text-gray-400 hover:text-white transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="text-sm text-gray-400 hover:text-white transition-colors" href="#">
            Refund Policy
          </a>
        </div>
      </div>
    </div>
  </footer>
)

export default function App() {
  const [route, setRoute] = useState("home")

  useEffect(() => {
    const onHash = () => {
      const r = (window.location.hash || "#home").replace("#", "")
      setRoute(r)
    }
    window.addEventListener("hashchange", onHash)
    onHash()
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const renderRoute = () => {
    switch (route) {
      case "home":
        return (
          <>
            <Hero setRoute={setRoute} />
            <Panels />
            <About />
            <Contact />
          </>
        )
      case "panels":
        return (
          <>
            <div className="pt-24"></div>
            <Panels />
          </>
        )
      case "about":
        return (
          <>
            <div className="pt-24"></div>
            <About />
          </>
        )
      case "contact":
        return (
          <>
            <div className="pt-24"></div>
            <Contact />
          </>
        )
      default:
        return <Hero setRoute={setRoute} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white antialiased">
      <Nav
        route={route}
        setRoute={(r) => {
          window.location.hash = `#${r}`
          setRoute(r)
        }}
      />

      <main>
        {renderRoute()}
        <Footer />
      </main>
    </div>
  )
}
