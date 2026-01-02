# free-tier-ai-router 🤖🔁

A lightweight API built with **Bun** and **TypeScript** that routes AI requests across multiple AI providers using a **round-robin strategy**.  
Each request is sent to a different provider, allowing efficient and balanced usage of **free-tier quotas**.

Currently supported providers:
- **Groq**
- **Cerebras**

---

## 🚀 Features

- Round-robin AI provider rotation
- Optimized usage of free-tier limits
- Ultra-fast runtime powered by Bun
- Minimal and dependency-free architecture
- Simple REST API
- Easy to extend with new AI providers

---

## 🧱 Tech Stack

- **Bun**
- **TypeScript**
- Native HTTP server (`Bun.serve`)

---

## 📦 Installation

```bash
bun install
