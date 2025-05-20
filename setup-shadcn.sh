#!/bin/bash

# Install dependencies
npm install -D tailwindcss postcss autoprefixer
npm install -D @types/node
npm install clsx tailwind-merge
npm install @radix-ui/react-icons
npm install @radix-ui/react-accordion
npm install @radix-ui/react-dialog
npm install @radix-ui/react-select
npm install @radix-ui/react-tabs
npm install @radix-ui/react-toast
npm install tailwindcss-animate

# Initialize Tailwind CSS
npx tailwindcss init -p

# Create components.json for shadcn/ui
echo '{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}' > components.json

# Create utils file
mkdir -p src/lib
echo 'import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}' > src/lib/utils.ts