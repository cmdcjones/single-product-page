# Eagle Creek — Cargo Hauler 40L Duffel Product Page

A premium product page for the Eagle Creek Cargo Hauler 40L Duffel Bag. Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Getting Started
Requires Node **v24.13.0**

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The dev server runs at `http://localhost:5173`. For the intended experience, open the browser developer tools and set the viewport to **375px wide**.

## Design Decisions

### Who I Designed For

This product page was designed for someone who is a traveler.

Travelers are people who commute daily, hike on the weekends, or pack up a week's worth of clothes to explore another country for several weeks.

Travelers need their luggage of choice, whether it's a backpack or large travel case, to be:
- **Durable:** To give you peace of mind when contending with unpredictable circumstances.
- **Spacious:** Be prepared for anything because you can bring everything.
- **Portable:** The flexibility to adapt to what you need right now.

All of these enable travelers to go hot, go cold, and go far.

### Visual Direction

- **Palette:** Warm buttercream yellow (`#F7F0D4`) with deep forest green (`#2C4A2E`) and amber accents (`#C8922A`). Chosen to evoke the outdoors. Sunlit trails or forest canopy.
- **Typography:** "Outfit" for headlines communicates flexibility, akin to the product, and modernity. While DM Sans provides clean, readable body text. The pairing explicitly avoids the rigidity of serifs.
- **Texture:** The subtle film grain overlay keeps the page from feeling "too digital".

### Storytelling Arc

The page follows a deliberate narrative structure designed to convert a skeptical browser:

1. **Emotional hook:** "One Bag. Every Road."
2. **Hero image + specs:** Establishes the product visually with key stats (weight, dimensions, material). A detail-oriented buyer can sense the durability.
3. **Why This Bag:** Frames the core tension (durability vs. portability) and positions the Cargo Hauler as the resolution.
4. **Feature cards:** Four numbered cards build the case methodically: durable > spacious > modular > sustainable.
5. **Three modes:** Interactive switcher demonstrates the bag's versatility (duffel > backpack > compressed).
6. **Tested in the wild:** Destination cards create aspiration and prove the bag's range across climates.
7. **Reviews:** Social proof from real-sounding travelers in specific locations adds credibility.
8. **Specs accordion:** For the buyer who truly needs to know that the product will stand the elements and time.
9. **CTA:** Color selection + "Add to Bag" comes last, after confidence is fully built.

### Interactions & Polish

- Scroll-triggered fade-in animations with staggered delays
- Interactive carry-mode switcher (duffel/backpack/compressed) with SVG icons
- Color swatch selector with ring animation
- "Add to Bag" button with success state transition
- Horizontally scrollable review cards with snap points
- Accordion sections for specs to reduce cognitive load
- Sticky header with backdrop blur
