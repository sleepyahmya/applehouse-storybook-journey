# Applehouse Storybook Journey

Project: My Interactive Fairytale Portfolio 🍎🏡

Act as an expert frontend developer, creative web designer, and patient coding mentor. Help me create a beautiful, interactive personal portfolio website that feels like exploring a vintage fairytale storybook.

1. Main Concept

My portfolio should look and feel like a cozy, magical apple-shaped house in an enchanted garden. Instead of a typical portfolio with a navbar, cards, and ordinary sections, visitors will explore my life, interests, skills, projects, photos, and love story by interacting with objects inside the house.

The visual inspiration is an old-fashioned, hand-painted Disney-style fairytale illustration, with warm golden lighting, vintage storybook textures, wooden furniture, flowers, mushrooms, little garden details, and a cozy atmosphere.

Use the reference image I provide as inspiration for the apple-house exterior and overall color palette. Do not simply recreate copyrighted artwork. Create an original design inspired by the general fairytale atmosphere.

2. Technology

Use:

React

Vite

JavaScript

CSS

React components for separate scenes and interactive objects

CSS animations and transitions

Keep the project beginner-friendly, organized, and easy to maintain. Use free assets or original illustrations. Avoid unnecessary paid libraries.

3. Opening Scene: The Apple House

When visitors first open the website, they should see a beautiful apple-shaped house surrounded by a magical garden.

Include:

A large red apple house as the main attraction

A wooden front door

Glowing windows

Flowers, mushrooms, grass, and little decorative details

Warm sunlight and a dreamy atmosphere

Subtle animations, such as swaying flowers, floating particles, glowing lights, or moving leaves

Door interaction

When the visitor hovers over the front door, show a small label such as "Come on in!"

The door should open with a smooth animation.

Show a cute character standing at the entrance.

When the visitor clicks the door, animate the transition into the house.

Make the opening scene feel like the beginning of an actual fairytale adventure.

4. Inside the House

After entering, show a cozy, vintage living room viewed from the visitor's perspective, as if they are exploring the room.

Include:

Wooden cabinets and bookshelves

A desk with a computer

A table and chairs

Windows overlooking a magical fruit garden

Photo frames hanging on the wall

A flower bouquet above or near a cabinet

Books, letters, plants, and other decorations

A front door that allows visitors to leave the house

Important: The objects must be part of the illustrated environment. Do not make the room look like a regular website dashboard placed on top of a background image.

5. Interactive Objects

Every important object should be clickable and have a hover effect or small label to tell visitors what it does.

Photo frames — My Photos

Hovering over a photo frame displays "My Photos."

Clicking it opens a photo gallery.

Display my pictures in a cute, vintage scrapbook style.

Allow visitors to close the gallery and return to the room.

Window — My Favorite Fruits

Clicking the window transitions to a beautiful fruit garden.

Include fruit trees, flowers, and a cozy outdoor atmosphere.

Display my favorite fruits through interactive objects in the garden.

Include a way to return to the house.

Bookshelf — My Favorite Books and Anime

Clicking the books opens a collection of my favorite books, manga, and anime.

Present the collection like a magical library.

Each book can be clicked to reveal its title, cover, and a short description.

Make the content easy for me to edit later.

Computer desk — My Skills and Projects

Clicking the computer opens my programming portfolio.

Include my skills, technologies, school projects, and future projects.

Present projects as interactive folders, floating windows, or vintage computer screens.

Allow each project to show its name, description, technologies, and project link.

Use placeholder content when my actual information has not been provided.

Flower bouquet — My Love Story

This is a special hidden section.

Hovering over the bouquet displays "A Little Love Story."

Clicking it opens a romantic, fairytale-inspired relationship section.

Include two names: Princess and Dodong.

Display our anniversary: October 17.

Add a romantic timeline, cute decorations, love letters, and a scrapbook-style photo area.

Make this section feel personal, warm, and romantic without looking overly flashy.

Keep personal details and photos editable.

Front door — My Socials

Clicking the front door takes visitors outside.

Show a small garden path with social media icons or signboards.

Include editable links to my GitHub, Facebook, Instagram, and other profiles.

Make sure external links work correctly.

Include a way to return inside the house.

6. Visual Design

Use a consistent visual style:

Vintage fairytale storybook

Warm reds, apple red, cream, forest green, brown, and golden yellow

Soft shadows and textured surfaces

Hand-painted-looking scenery

Cozy lighting

Rounded, charming details

Elegant but readable typography

Smooth, gentle animations

A magical, nostalgic feeling

Avoid:

A generic portfolio template

A typical admin dashboard

Excessive modern glassmorphism

Too many rectangular cards

Harsh colors or distracting animations

A plain static background with unrelated buttons placed over it

7. Animation and Exploration

The experience should feel interactive and alive.

Add:

Hover animations for objects

Smooth scene transitions

Door-opening animation

Gentle environmental animations

Clickable hotspots positioned over illustrated objects

Small text labels when hovering over important objects

A way to return to the previous scene or main room

A small help button explaining which objects visitors can interact with

For desktop, support mouse hovering and clicking. For mobile, make objects tap-friendly and ensure the experience works without hover.

8. Artwork and Asset Organization

Plan the artwork so individual objects can be animated independently.

For example:

Background scenery

Apple-house exterior

Front door

Windows

Flowers and plants

Room background

Cabinets

Books

Photo frames

Computer

Bouquet

Use separate transparent images or layered elements when possible. If suitable artwork is unavailable, create an attractive original CSS illustration or use appropriately licensed assets.

Do not use one flattened image for the entire website if it prevents the door, flowers, or other objects from animating independently.

Organize assets in clear folders and keep asset sources documented.

9. Code Organization

Use a clean structure similar to:

src/

components/

scenes/

data/

assets/

styles/

App.jsx

main.jsx

Separate the main scenes and reusable interactive objects into components. Store editable portfolio information in data files instead of scattering it throughout the code.

Use React state to control which scene is currently displayed and which modal or collection is open.

Keep the code understandable for a third-year BSIT student. Avoid unnecessary abstractions, overly complicated libraries, and excessive comments.

10. Development Rules

Please follow these instructions carefully:

First inspect my existing project folder before changing anything.

If no project exists, create the React + Vite setup.

Do not build the entire website in one enormous response.

Work in small, testable milestones.

Begin with the apple-house entrance only.

Make the first scene visually impressive before proceeding.

Provide the complete code for every file you create or modify.

Tell me the exact file paths for the code.

Explain how to install dependencies and run the website locally.

Test the code and fix errors before moving to the next milestone.

Do not remove existing project files without explaining why.

Use placeholder content for information I have not supplied.

Ask me only when an important decision or asset is genuinely needed.

Keep the website responsive and accessible.

Do not claim that something works unless it has been implemented and tested.

11. Milestones

Build the project in this order:

Milestone 1: Apple-house entrance, animated door, hover labels, and transition into the house.

Milestone 2: Cozy living room with interactive objects and a help button.

Milestone 3: Photo gallery and scrapbook.

Milestone 4: Magical fruit garden.

Milestone 5: Favorite books and anime library.

Milestone 6: Computer desk with programming skills and project portfolio.

Milestone 7: Romantic relationship section with the flower bouquet, anniversary, and scrapbook.

Milestone 8: Outdoor garden with social media links.

Milestone 9: Polish animations, mobile interactions, accessibility, performance, and deployment.

Your First Task

Start by inspecting my project folder and checking whether React + Vite is already configured.

Then implement Milestone 1 only.

Before coding, briefly explain your approach and how you will create the visual style. After implementation, give me the complete code, the file paths, and the commands I need to run the website locally.

Do not continue to Milestone 2 until I confirm that the first scene works and I am happy with it.

My goal is to create a portfolio that feels like entering my own little fairytale world, where every object tells a story about me. Make it magical, personal, interactive, and genuinely beautiful.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/904b1091-0a43-52a8-be13-62c908dd8bf7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
