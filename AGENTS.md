# Portfolio technical review cadence

After each new user request concerning this portfolio, increment `promptsSinceReview` in `.agents/performance-audit-cadence.json`. When it reaches 3, spawn a dedicated technical review agent for one bounded pass, then reset the counter to 0 after the pass completes. The review should check performance and bugs, make safe fixes, and preserve the website's structure, visual design, and content unless the user asks otherwise. User requests to stop or change this cadence take precedence.

This is a prompt-driven workflow for agents working in this repository. It does not run in the background between conversations.
