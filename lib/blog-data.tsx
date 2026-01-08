import React from "react";

export const blogPosts = [
    {
        slug: "the-developers-canvas",
        title: "The Developer’s Canvas: Why Design Sense Is Your Next Level-Up",
        date: "Jan 08, 2026",
        readTime: "5 min read",
        excerpt: "In 2026, great developers aren’t judged only by what they build — but by how it feels to use. That’s where design sense becomes your next real level-up.",
        content: (
            <>
                <p className="mb-4">
                    We’ve all seen it: an app that technically works, but feels… off. The buttons respond, pages load, features exist — yet the experience doesn’t feel smooth, polished, or enjoyable.
                </p>
                <p className="mb-4">
                    In 2026, great developers aren’t judged only by what they build — but by how it feels to use. That’s where design sense becomes your next real level-up.
                </p>
                <p className="mb-4">
                    Developing a design eye isn’t about becoming a designer. It’s about expanding your toolkit so the interfaces you build feel as good as they function.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-2">The Architecture of Good Design</h4>
                <p className="mb-4">
                    Just like clean code follows principles, strong UI follows structure and logic.
                </p>

                <h5 className="font-semibold mt-4 mb-2">Visual Hierarchy — the logic of the screen</h5>
                <p className="mb-4">
                    Design is not random decoration. It’s visual logic. By changing font size, weight, and contrast, you guide users toward what matters most — just like highlighting key parts of a system. If everything looks the same, nothing feels important.
                </p>

                <h5 className="font-semibold mt-4 mb-2">The Power of Whitespace</h5>
                <p className="mb-2">
                    In code, spacing makes logic readable. In UI, spacing makes experience breathable. Good whitespace:
                </p>
                <ul className="list-disc list-inside space-y-1 mb-4 ml-2">
                    <li>Reduces cognitive load</li>
                    <li>Improves focus</li>
                    <li>Makes interfaces feel premium instead of crowded</li>
                </ul>
                <p className="mb-4">
                    A calm layout is a fast layout — not in milliseconds, but in mental effort.
                </p>

                <h5 className="font-semibold mt-4 mb-2">Purposeful Consistency</h5>
                <p className="mb-2">
                    Think of this as your design system mindset. Consistent button styles, spacing, border radius, and typography turn scattered components into a cohesive product. Users feel trust when an interface behaves predictably. Consistency is not repetition — it’s reliability.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-2">Motion: The Bridge Between Static and Alive</h4>
                <p className="mb-2">
                    One of the fastest ways to upgrade your UI is through motion libraries like Framer Motion, GSAP, and React Spring. Motion is not decoration. It’s communication.
                </p>
                <p className="mb-4">
                    When something fades in, slides, or gently scales, you’re telling the user: “Yes — your action was received.”
                </p>

                <h5 className="font-semibold mt-4 mb-2">Why motion matters</h5>
                <ul className="list-disc list-inside space-y-2 mb-4 ml-2">
                    <li><strong>Smooth state changes:</strong> No harsh pops. No sudden jumps. Just calm transitions.</li>
                    <li><strong>Visual feedback:</strong> Hover effects, button taps, loading states — every micro-interaction builds confidence.</li>
                    <li><strong>Attention control:</strong> Subtle animation guides users better than any tooltip ever could.</li>
                </ul>
                <p className="mb-4">
                    A static UI feels finished. A moving UI feels alive.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-2">Why Design Sense Makes You a Better Developer</h4>
                <p className="mb-4">
                    Design awareness doesn’t just help users — it helps you.
                </p>

                <h5 className="font-semibold mt-4 mb-2">1. You start thinking in systems</h5>
                <p className="mb-2">
                    Instead of random colors and spacing, you think in design tokens, spacing scales, and typography rhythm. Your UI becomes easier to maintain and easier to scale.
                </p>

                <h5 className="font-semibold mt-4 mb-2">2. You build for perceived performance</h5>
                <p className="mb-4">
                    A fast experience isn’t only about load time. It’s about how fast it feels. Skeletons, transitions, and micro-feedback make waiting invisible. The user feels speed — even when real speed stays the same.
                </p>

                <h5 className="font-semibold mt-4 mb-2">3. You deliver craftsmanship, not just features</h5>
                <p className="mb-4">
                    When spacing is tight, motion is smooth, and contrast is balanced, the product feels intentional. That polish tells users: This was built with care. And care is what separates tools from experiences.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-2">Moving Forward</h4>
                <p className="mb-2">
                    Design sense grows the same way coding skill does — by practice, not theory. Every project is a chance to notice alignment, spacing, contrast, timing, and motion. These details turn your work from functional to memorable.
                </p>
                <p className="mb-4">
                    You don’t need to become a designer. You just need to start thinking like someone who cares about the experience.
                </p>
            </>
        )
    },
    {
        slug: "real-time-webrtc-guide",
        title: "Real-Time in the Browser: A Developer’s Guide to WebRTC",
        date: "Dec 24, 2025",
        readTime: "6 min read",
        excerpt: "As developers, we’ve spent decades perfecting the \"Request-Response\" cycle. But when it comes to live video streaming, voice calls, or instant data sharing, the traditional HTTP model falls apart.",
        content: (
            <>
                <p className="mb-4">
                    As developers, we’ve spent decades perfecting the &quot;Request-Response&quot; cycle. But when it comes to live video streaming, voice calls, or instant data sharing, the traditional HTTP model falls apart. You can’t wait for a 3-way TCP handshake when you’re trying to tell your teammate there’s an enemy behind them in a lag-free game.
                </p>
                <p className="mb-4">
                    That’s where WebRTC (Web Real-Time Communication) comes in. It is arguably one of the most transformative browser APIs, allowing peer-to-peer (P2P) communication without needing a single plugin.
                </p>
                <h4 className="text-lg font-semibold mt-6 mb-2">What is WebRTC?</h4>
                <p className="mb-4">
                    At its core, WebRTC is an open-source project that provides browsers and mobile applications with real-time communication capabilities via simple APIs. It allows two devices to talk directly to each other, exchanging audio, video, and arbitrary data.
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4 ml-2">
                    <li><strong>Ultra-low Latency:</strong> Because it uses UDP, it prioritizes speed over &quot;perfect&quot; delivery.</li>
                    <li><strong>P2P Architecture:</strong> Most data travels directly between users, reducing server costs and increasing privacy.</li>
                    <li><strong>End-to-End Encryption:</strong> Security is mandatory; WebRTC encrypts all data using SRTP and DTLS.</li>
                </ul>
                <h4 className="text-lg font-semibold mt-6 mb-2">The WebRTC Architecture</h4>
                <p className="mb-4">
                    To understand how WebRTC works, you have to look at the three main JavaScript APIs that govern its behavior:
                </p>
                <ul className="list-disc list-inside space-y-2 mb-4 ml-2">
                    <li><strong>MediaStream (getUserMedia):</strong> Accesses the user’s camera and microphone.</li>
                    <li><strong>RTCPeerConnection:</strong> The &quot;heavy lifter.&quot; This API handles the entire lifecycle of a P2P connection.</li>
                    <li><strong>RTCDataChannel:</strong> Allows for the bidirectional transfer of any data (JSON, files, binary).</li>
                </ul>
                <h4 className="text-lg font-semibold mt-6 mb-2">How WebRTC Works (The Lifecycle)</h4>
                <p className="mb-4">
                    Building a WebRTC app is a paradox: it’s a P2P technology, but you cannot build it without a server. Before two peers can talk, they need to know where the other person is and what kind of data they can handle. This process is called Signaling.
                </p>
                <p className="mb-2"><strong>Step 1: Signaling (The Handshake)</strong> - Exchanging SDP offers and answers via a signaling server.</p>
                <p className="mb-2"><strong>Step 2: NAT Traversal (ICE, STUN, and TURN)</strong> - Finding public IP addresses and establishing a connection path.</p>
                <p className="mb-4"><strong>Step 3: P2P Communication</strong> - Direct data streaming between browsers.</p>
            </>
        )
    }
];
