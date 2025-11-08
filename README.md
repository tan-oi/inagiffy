# Dynamic Map Visualizer

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Gemini](https://img.shields.io/badge/Powered%20by-Gemini-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white)](https://gemini.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Shadcn UI](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)

> An interactive web application that dynamically generates and displays beautiful, node-based learning maps from user input while considering user's experience levels and is **powered by the Gemini 2.5 Flash model**. .

## [Check out the live link!](https://inagiffy-assignment-one.vercel.app/)

<p align="center">
  <img src="./public/DEMO.gif" width="800" />
</p>

## ✨ Key Features

- **Dynamic Map Generation**: Provide input to have a map dynamically generated and rendered.
- **Interactive UI**: A clean, modern, and responsive user interface built with Next.js and Shadcn UI.
- **Custom Node Display**: Visualizes data using custom-styled nodes for a unique look and feel.
- **Serverless API**: Leverages Next.js API routes for backend logic without needing a separate server.
- **Type-Safe Codebase**: Fully written in TypeScript for better developer experience and fewer runtime errors.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
- [npm](https://www.npmjs.com/) or your favorite package manager

### Installation & Setup

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/tan-oi/inagiffy-assignment.git
    cd inagiffy-assignment
    ```

2.  **Set up environment variables:**
    Create a file named `.env.local` in the root of the project and add your Gemini API key:

    ```env
    GEMINI_API_KEY="YOUR_API_KEY_HERE"
    ```

3.  **Install dependencies:**

    ```bash
    npm install
    ```

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

5.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the application in action.

## 🛠️ How It Works

The application follows a simple, yet powerful, client-server architecture within the Next.js framework.

1.  **User Input**: The user provides data through the `UserInput` component on the homepage (`app/page.tsx`).
2.  **API Request**: The client-side code sends this data to the `/api/generate-map` API endpoint.
3.  **Backend Processing**: The API route (`app/api/generate-map/route.ts`) receives the request. It uses the `map-transform.ts` to process the input and transform it into a structured map format.
4.  **API Response**: The server sends the structured map data back to the client.
5.  **Rendering the Map**: The `HomeClient` component receives the data and passes it to the `Map` component, which then renders the visual representation of the map using custom reactflow nodes.

## Design Choice : Layout mapping

A key challenge was to render the LLM output data in a clean, presentable manner. Instead of relying on LLM or any heavy third party library for placement, I implemented a mapping function in `lib/map-transform.ts`.

- **How it works** : This function treats the LLM returned nodes and edges as a tree. It identifies the root nodes by checking which node has got no parent, and then recursively traverses the link edges provided by the LLM, calculating `(x,y)` coordinates for every node, eventually forming a tree like structure.

- **Trade off** :
  - **Benefits** : It provides complete control and does not add any extra dependency, helping keep the project lightweight and workable.
  - **Cons** : This custom function works fine for a smaller and less important usecase like this, but in place where exact positioning of nodes matter, it would be better to use some third party library as given in the docs of `ReactFlow`

## 📂 Project Structure

Here's an overview of the key files and directories in this project:

```
inagiffy-assignment/
├── app/
│   ├── api/generate-map/route.ts   # The core backend API for map generation
│   ├── layout.tsx                  # Main app layout
│   └── page.tsx                    # The main homepage component
├── components/
│   ├── ui/                         # Reusable UI components from Shadcn
│   ├── custom-display-node.tsx     # Custom component for rendering map nodes
│   ├── home-client.tsx             # Client-side wrapper for homepage logic
│   ├── map.tsx                     # The main map rendering component
│   └── user-input.tsx              # Component for the user input form
├── lib/
│   ├── map-transform.ts            # Core logic for transforming input to map data
│   ├── types.ts                    # TypeScript type definitions
│   └── utils.ts                    # Utility functions
├── public/
│   └── *.svg                       # Static assets and icons
└── package.json                    # Project dependencies and scripts
```

## 🔧 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Linting**: [ESLint](https://eslint.org/)
- **Deployment**: [Vercel](https://vercel.com/) (Recommended)

---
