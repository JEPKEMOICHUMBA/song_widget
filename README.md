Project Title
# Song Recommendation Widget (TypeScript + TailwindCSS)

Overview 
This is a minimal working example built using TypeScript and TailwindCSS.  
It showcases how to create a simple interactive widget that recommends songs based on user interactions.

Features
- Randomized song recommendations  
- Shuffle functionality  
- Dynamic UI updates using DOM manipulation  
- Avatar generation using SVG to Data URI  
- TypeScript interfaces, functions, and type safety  

Tech used
- TypeScript
- TailwindCSS (CDN)
- Vite (development server)

Project Setup
npm install
npm run dev

File Structure
/src
  ├── main.ts
  ├── style.css
index.html
vite.config.ts
README.md
tsconfig.json

How it works.
- main.ts defines a Recommendation interface.
- The widget picks random songs from an array.
- The avatar is generated from the artist name using an inline SVG.
- Button clicks trigger TypeScript functions that update UI content.

Expected Output
When the user clicks "Get Recommendation", the UI updates with:
- Song title
- Artist name
- Mood description
- Dynamic avatar

Author
Built by Lesley Chumba.