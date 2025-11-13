export function generateContent(idea: string, formats: string[]) {
  const content: any = {};

  if (formats.includes("story")) {
    content.story = generateStoryIdeas(idea);
  }

  if (formats.includes("script")) {
    content.script = generateScript(idea);
  }

  if (formats.includes("visual")) {
    content.visual = generateVisualPlanning(idea);
  }

  if (formats.includes("shotlist")) {
    content.shotlist = generateShotList(idea);
  }

  if (formats.includes("voiceover")) {
    content.voiceover = generateVoiceover(idea);
  }

  if (formats.includes("poster")) {
    content.poster = generatePosterPrompts(idea);
  }

  if (formats.includes("video")) {
    content.video = generateVideoPrompts(idea);
  }

  if (formats.includes("social")) {
    content.social = generateSocialMedia(idea);
  }

  return content;
}

function generateStoryIdeas(idea: string) {
  return `TITLE: ${extractTitle(idea)}

LOGLINE:
${extractLogline(idea)}

GENRE: ${determineGenre(idea)}

THREE-ACT SUMMARY:

Act 1 - Setup:
The story opens with our protagonist in their ordinary world, unaware of the extraordinary journey ahead. We establish the central conflict and the stakes that will drive the narrative forward. The inciting incident disrupts their comfortable existence and sets them on an irreversible path.

Act 2 - Confrontation:
Our hero faces escalating challenges and obstacles, testing their resolve and forcing them to grow. Relationships are strained, alliances are formed and broken, and the true nature of the conflict becomes clear. The midpoint brings a major revelation that shifts the direction of the story.

Act 3 - Resolution:
All storylines converge in a climactic confrontation where the protagonist must face their greatest fear. The conflict reaches its peak, and through courage, sacrifice, or newfound wisdom, a resolution emerges. The final scenes show how the journey has transformed our hero and their world.

THEMES:
- Transformation and self-discovery
- The nature of courage and sacrifice
- The power of human connection
- Confronting the unknown

TONE: Cinematic, emotionally resonant, visually striking with moments of quiet reflection balanced with intense dramatic peaks.`;
}

function generateScript(idea: string) {
  return `SCREENPLAY FORMAT

FADE IN:

EXT. OPENING LOCATION - DAY

[Establish the world with vivid sensory details. The camera moves through the environment, building atmosphere and introducing visual motifs that will recur throughout the film.]

We see the PROTAGONIST (details based on your concept) in their element. Their body language, surroundings, and interactions reveal character without exposition.

INT. KEY LOCATION - MOMENTS LATER

PROTAGONIST
(emotional state evident in delivery)
[Dialogue that reveals character motivation and sets up the central conflict. Natural, emotionally honest, avoiding exposition.]

[An event occurs that disrupts the status quo - the inciting incident. Action lines describe visual storytelling: expressions, reactions, the weight of the moment.]

SECONDARY CHARACTER
(urgency in voice)
[Dialogue that introduces conflict or provides crucial information, delivered with subtext and emotional complexity.]

[A beat of silence. Visual storytelling: eyes meeting, realization dawning, the decision being made internally before it's spoken.]

PROTAGONIST
(with newfound determination)
[The choice that commits them to the journey. Brief, powerful, showing not telling.]

MONTAGE SEQUENCE:
- Quick cuts showing preparation or passage of time
- Visual metaphors for internal transformation
- Building tension and anticipation
- Emotional beats that connect us to character

[Continue with 3-5 key scenes that demonstrate the structure: rising action, midpoint revelation, darkest moment, climactic confrontation, resolution]

FINAL SCENE:

[Emotional payoff. Visual callbacks to opening. Character transformation evident in subtle details. A moment of reflection or a look toward the future.]

FADE TO BLACK.

[Music swells. Credits roll over symbolic imagery from the journey.]`;
}

function generateVisualPlanning(idea: string) {
  return `VISUAL STORYBOARD DESCRIPTIONS

SEQUENCE 1: OPENING
Frame 1: Wide establishing shot - Use golden hour lighting or moody overcast depending on tone. Camera starts high and wide, slowly pushing in. Color palette: muted naturals with one accent color that represents hope or danger.

Frame 2: Medium shot of protagonist - Shallow depth of field, subject in sharp focus, background softly blurred. Natural light from window creates chiaroscuro effect. Camera at eye level, intimate and humanizing.

Frame 3: Close-up on significant object - Rack focus from character to meaningful item. Lighting highlights the object's importance. This visual will callback later in the film.

SEQUENCE 2: INCITING INCIDENT
Frame 4: Dynamic camera movement - Handheld or Steadicam following character urgently through space. Lighting shifts from warm to cool, signaling tonal change. Quick cuts, kinetic energy.

Frame 5: Extreme close-up - Character's eyes, capturing the moment of realization. Shallow focus, intimate, emotional. Single light source, dramatic shadows.

SEQUENCE 3: MIDPOINT
Frame 6: Aerial shot - Bird's eye view showing character's isolation or the scale of their challenge. Harsh lighting, long shadows. Symmetrical composition for dramatic effect.

Frame 7: Two-shot confrontation - Characters in profile, facing each other, tension in the negative space between them. Low-key lighting, dramatic contrast.

SEQUENCE 4: CLIMAX
Frame 8: Low angle shot - Character empowered, camera looking up. Backlit for silhouette effect with rim lighting defining edges. Sense of triumph or determination.

Frame 9: Slow motion sequence - Key emotional or action moment stretched for impact. Ethereal lighting, particles in air catching light, dreamlike quality.

SEQUENCE 5: RESOLUTION
Frame 10: Mirror of opening shot - Same location and framing but lighting and mood transformed. Visual evidence of character journey. Camera pulls back, giving space for reflection.

LIGHTING NOTES:
- Use natural light wherever possible for authenticity
- Motivated lighting - all light sources should be justified
- Color temperature shifts mark emotional transitions
- Shadows as storytelling tools

CAMERA NOTES:
- Stable, composed shots for calm moments
- Handheld for intensity and urgency
- Slow push-ins for building tension
- Pull-backs for emotional distance or revelation

MOOD PALETTE:
- Cool blues and teals for isolation, mystery
- Warm golds and oranges for intimacy, hope
- Desaturated for bleakness or past
- Saturated for heightened emotion or fantasy`;
}

function generateShotList(idea: string) {
  return `SHOT LIST BREAKDOWN

SCENE 1 - OPENING
Shot 1: Drone shot, 4K, descending from 200ft to eye level - 45 seconds
Shot 2: Wide establishing, locked-off tripod, full scene - 10 seconds
Shot 3: Medium shot, protagonist, Steadicam, slow push-in - 20 seconds
Shot 4: Close-up, hands or significant object, slider, left to right - 8 seconds
Shot 5: Over-the-shoulder, tripod, character POV - 15 seconds

SCENE 2 - INCITING INCIDENT
Shot 6: Handheld medium, following character, continuous take - 30 seconds
Shot 7: Quick cuts montage, 8-10 shots at 1-3 seconds each
Shot 8: Extreme close-up, eyes, locked-off, shallow focus - 5 seconds
Shot 9: Wide reaction shot, character in environment - 12 seconds
Shot 10: Low angle, looking up at character or threat - 8 seconds

SCENE 3 - DIALOGUE/INTERACTION
Shot 11: Two-shot, both characters in frame, tripod - 20 seconds
Shot 12: Singles, character A, medium close-up - multiple takes
Shot 13: Singles, character B, matching angle and lens - multiple takes
Shot 14: Insert shot, detail that matters to scene - 4 seconds
Shot 15: Wide re-establish, shows spatial relationship - 8 seconds

SCENE 4 - ACTION/MOVEMENT
Shot 16: Tracking shot, Steadicam or gimbal, following action - 35 seconds
Shot 17: High-speed camera, 120fps, slow-motion moment - 10 seconds real-time
Shot 18: POV shot, character perspective, handheld or GoPro - 15 seconds
Shot 19: Aerial, drone parallel to action - 20 seconds
Shot 20: Static wide, action moves through frame - 25 seconds

SCENE 5 - EMOTIONAL PEAK
Shot 21: Slow push-in, tripod or slider, starting wide ending tight - 30 seconds
Shot 22: Profile close-up, side lighting, emotional reaction - 8 seconds
Shot 23: Over-shoulder reverse, connecting emotional beat - 10 seconds
Shot 24: Single tear or detail, macro lens, extreme close-up - 5 seconds
Shot 25: Pull-back reveal, emotional context - 20 seconds

SCENE 6 - RESOLUTION
Shot 26: Matching shot to opening, showing transformation - 15 seconds
Shot 27: Slow-motion walk away or toward, 60fps - 12 seconds real-time
Shot 28: Crane or drone rising, character becoming small - 30 seconds
Shot 29: Final close-up, eyes or smile, hope - 8 seconds
Shot 30: Fade-out wide, full environment, letting go - 20 seconds

TECHNICAL SPECS:
- Camera: 4K minimum, 6K preferred for post flexibility
- Lenses: 24mm, 35mm, 50mm, 85mm (full frame equivalent)
- Frame rate: 24fps standard, 60/120fps for slow-mo
- Gimbal/Stabilizer: for all moving shots
- Tripod: for locked-off dramatic moments
- Lighting: portable LED panels, reflectors, diffusion`;
}

function generateVoiceover(idea: string) {
  return `VOICEOVER NARRATION

[Opening - Reflective, mysterious tone]

"There are moments when everything changes. When the world you knew becomes a memory, and the path ahead is hidden in shadow. This... was one of those moments."

[Pause for visual storytelling]

[Building tension - Voice gains strength]

"They say courage isn't the absence of fear. It's moving forward despite the weight of it crushing your chest, stealing your breath, whispering all the reasons you should turn back."

[Emotional vulnerability]

"I didn't feel brave. I felt small. Uncertain. Every step forward felt like betraying the safety I'd known. But something inside me... something refused to let go of hope."

[Midpoint revelation - Realization dawning]

"That's when I understood. This wasn't about becoming someone new. It was about discovering who I'd always been. Beneath the fear. Beneath the doubt. Waiting."

[Conflict intensifies - Urgency, determination]

"There would be no turning back. No second chances. No safe harbor to retreat to. Only forward. Only through. Only the choice to rise or fall on this moment."

[Darkest moment - Vulnerable, raw]

"In that darkness, I found myself questioning everything. Was I enough? Could I carry this weight? What if I failed? What if all of this... meant nothing?"

[Pause - let the emotion breathe]

[Climax - Powerful, resolute]

"But then... clarity. Pure and undeniable. This was never about being enough. It was about being willing. Willing to try. To fall. To rise again. To matter."

[Resolution - Peaceful, transformed]

"They say the journey changes you. That you're not the same person who started walking this path. They're right. But it's not the journey that transforms you. It's the choice. The one you make every single day. To keep going."

[Final beat - Hope, looking forward]

"This is not an ending. It's a beginning. And I'm ready."

[Silence. Music swells.]

DELIVERY NOTES:
- Intimate, close-mic quality
- Natural pacing with emotional pauses
- Avoid theatrical delivery - authenticity over drama
- Vulnerable but strong
- Let silence carry weight
- Music underscore should support, not overwhelm
- Consider recording multiple takes with different emotional colors`;
}

function generatePosterPrompts(idea: string) {
  return `AI IMAGE GENERATION PROMPTS

MAIN POSTER CONCEPT 1:
"Cinematic movie poster, dramatic lighting, a lone figure standing against an vast landscape, golden hour sunset, epic scale, photorealistic, detailed, moody atmosphere, volumetric lighting, 8K quality, professional color grading, film grain texture, anamorphic lens flare, theatrical poster style"

Negative prompt: "cartoon, anime, low quality, blurry, distorted, text, watermark"

MAIN POSTER CONCEPT 2:
"Close-up portrait, intense emotional expression, dramatic side lighting, shallow depth of field, cinematic color grading, teal and orange color palette, film noir style, high contrast, professional photography, 4K detail, movie poster composition"

Negative prompt: "smile, cheerful, bright, overexposed, amateur"

ALTERNATIVE POSTER 1:
"Symmetrical composition, centered subject, minimalist design, bold colors, silhouette backlit, mysterious atmosphere, professional movie poster, clean design, striking visual, high impact, editorial photography style"

Negative prompt: "busy, cluttered, multiple subjects, confusing composition"

TEASER POSTER:
"Abstract concept, symbolic imagery, deep shadows, single light source, artistic interpretation, moody and mysterious, avant-garde design, fine art photography, cinematic still, evocative, minimalist"

Negative prompt: "literal, obvious, cliché, stock photo"

CHARACTER POSTER:
"Full body portrait, heroic pose, dramatic backlighting, environmental context visible, cinematic atmosphere, epic scale, professional color grading, detailed costume/wardrobe, wind-blown effect, powerful stance, theatrical lighting"

Negative prompt: "casual, snapshot, bland, unflattering"

THUMBNAIL CONCEPT 1 (YouTube/Social):
"Eye-catching composition, high contrast, vibrant colors, clear focal point, dramatic expression, professional lighting, text-space-friendly layout, mobile-optimized design, scroll-stopping visual, 16:9 or 4:5 aspect ratio"

THUMBNAIL CONCEPT 2 (YouTube/Social):
"Split-screen composition, before/after visual, contrasting elements, bold color blocks, cinematic quality, clean design, high visual impact, designed for small screens, intriguing and mysterious"

SETTINGS TO USE:
- Aspect Ratio: 2:3 for posters, 16:9 for thumbnails
- Quality: Maximum/Ultra/High detail
- Style: Photorealistic, cinematic, film photography
- Lighting: Dramatic, volumetric, golden hour
- Color: Teal and orange, or monochromatic for drama

TOOLS RECOMMENDED:
- Midjourney: Use --ar 2:3 --v 6 --style raw
- DALL-E 3: Descriptive, detailed prompts work best
- Stable Diffusion: Use cinematic model, add "movie poster" to prompt
- Leonardo AI: Use PhotoReal mode for best results`;
}

function generateVideoPrompts(idea: string) {
  return `AI VIDEO GENERATION PROMPTS
(Optimized for RunwayML, Pika, DesignArena, and similar tools)

OPENING SEQUENCE - ESTABLISHING SHOT
Prompt: "Slow drone flyover of a vast landscape at golden hour, cinematic camera movement descending from clouds, volumetric lighting rays through atmosphere, photorealistic, 4K quality, smooth motion, establishing shot, epic scale"

Duration: 5-8 seconds
Camera: Slow descending motion, forward push
Mood: Epic, atmospheric, establishing tone

SCENE 1 - CHARACTER INTRODUCTION
Prompt: "Medium shot of person standing alone in environment, slow camera push-in, natural lighting, cinematic color grading, subtle wind movement in hair/clothes, contemplative expression, photorealistic, film quality"

Duration: 4-6 seconds
Camera: Slow push-in, stable
Mood: Intimate, character-focused, emotional

SCENE 2 - EMOTIONAL MOMENT
Prompt: "Close-up of face, dramatic side lighting, single tear rolling down cheek, shallow depth of field, cinematic bokeh, emotional intensity, photorealistic detail, subtle micro-expressions, high quality"

Duration: 3-5 seconds
Camera: Locked-off, intimate framing
Mood: Vulnerable, powerful, emotional peak

SCENE 3 - ACTION MOMENT
Prompt: "Dynamic tracking shot following subject running through space, motion blur on background, dramatic lighting, handheld camera feel, urgent energy, cinematic action sequence, photorealistic, intense movement"

Duration: 4-6 seconds
Camera: Fast tracking, kinetic energy
Mood: Urgent, energetic, tension-building

SCENE 4 - REVELATION SHOT
Prompt: "Wide shot revealing full environment, character small in frame, dramatic sky, volumetric lighting, scale and isolation, cinematic composition, breathtaking vista, photorealistic landscape, awe-inspiring"

Duration: 5-8 seconds
Camera: Static or slow reveal
Mood: Awe, realization, scope

SCENE 5 - CONFRONTATION
Prompt: "Two-shot of figures facing each other, dramatic backlighting, silhouette effect, tension in composition, cinematic framing, high contrast lighting, standoff atmosphere, photorealistic, intense"

Duration: 4-5 seconds
Camera: Locked-off, dramatic angle
Mood: Tense, confrontational, climactic

SCENE 6 - TRANSFORMATION
Prompt: "Slow-motion shot of subject, particles of light floating around, ethereal glow, magical realism, cinematic color grading, transformation moment, photorealistic with fantastical elements, beautiful lighting"

Duration: 5-7 seconds
Camera: Slow-motion, floating feel
Mood: Transcendent, transformative, magical

SCENE 7 - CLIMACTIC MOMENT
Prompt: "Low angle shot looking up at subject, powerful stance, dramatic sky behind, heroic composition, backlit, strong contrast, cinematic superhero style, epic moment, photorealistic, triumphant"

Duration: 3-5 seconds
Camera: Low angle, empowering framing
Mood: Triumphant, powerful, heroic

SCENE 8 - RESOLUTION
Prompt: "Slow pull-back from close-up to wide shot, subject walking away, sunset lighting, peaceful atmosphere, cinematic ending, emotional closure, photorealistic, letting go moment, beautiful composition"

Duration: 6-10 seconds
Camera: Slow pull-back, revealing more
Mood: Peaceful, reflective, closure

CLOSING SHOT
Prompt: "Extreme wide shot, subject becoming small in vast landscape, crane shot rising and pulling back, golden hour magic hour lighting, cinematic fade, end credits feel, photorealistic, epic scale, peaceful"

Duration: 8-10 seconds
Camera: Rising and pulling back
Mood: Epic, complete, peaceful

TECHNICAL SETTINGS:
- Motion: 1-3 (lower = more stable, higher = more movement)
- Camera Motion: Specify clearly (push-in, pull-back, track, crane, etc.)
- Aspect Ratio: 16:9 for standard, 2.39:1 for cinematic
- Quality: Maximum available
- Frame Rate: 24fps for cinematic feel

TIPS FOR BEST RESULTS:
- Keep prompts clear and specific about camera movement
- Specify lighting conditions explicitly
- Use "cinematic" and "photorealistic" consistently
- Avoid complex prompts - simpler often works better
- Generate multiple variations and select best
- Consider continuity between shots
- Use consistent color grading terms across shots`;
}

function generateSocialMedia(idea: string) {
  return `SOCIAL MEDIA CONTENT PACKAGE

VIDEO TITLES (YouTube):
1. "${extractTitle(idea)} | Official Cinematic Short Film"
2. "The Story Behind '${extractTitle(idea)}' | Behind The Scenes"
3. "This Film Will Change How You See [Theme] | ${extractTitle(idea)}"

SHORT TITLES (TikTok/Reels/Shorts):
1. "When everything changes in an instant... 🎬"
2. "The most emotional scene we filmed ❤️"
3. "This took 6 months to create | Behind the scenes"
4. "POV: You discover [key story element]"

CAPTIONS - MAIN POST:
"🎬 After months of passion, planning, and persistence, I'm proud to share '${extractTitle(idea)}'

This film explores [theme] in a way that's both intimate and epic. Every frame was crafted to make you feel something real.

From the first spark of an idea to the final frame, this has been a journey of creative discovery. I hope it moves you the way it moved us making it.

Watch now. Let me know what you feel. 🎥✨

#filmmaker #shortfilm #cinematography #independentfilm #filmmaking"

CAPTIONS - BEHIND THE SCENES:
"The magic happens in the details ✨

Swipe to see how we transformed [location] into the world of ${extractTitle(idea)}.

What looks effortless on screen took [timeframe], [number] crew members, and countless cups of coffee to create.

Slide 3 is my favorite - that's the moment we knew we had something special 🎬

#behindthescenes #filmmaking #cinematography #moviemaking #bts"

CAPTIONS - SHORT FORM:
"This moment took 47 takes to get right 😭 Worth it? Watch till the end... #filmmaker #cinematography #shortfilm"

HASHTAG STRATEGY:

Primary (High Relevance):
#filmmaker #filmmaking #shortfilm #cinematography #independentfilm #moviemaking #filmproduction #cinema #cinematic #storytelling

Secondary (Engagement):
#cinematographer #filmmakers #filmlife #directorlife #indiefilm #filmcommunity #filmisnotdead #cinemaphotography #visualstorytelling #filmcraft

Trending (Platform Specific):
#fyp #foryou #viral (TikTok)
#reels #reelsinstagram #trending (Instagram)
#filmmaking #cinematography #shortfilm (YouTube)

Niche (Target Audience):
#[genre]film #emotionalstorytelling #artistsoninstagram #creativecommunity #filmmakersworld

ENGAGEMENT HOOKS:

Opening Lines for Videos:
- "This is the story of..."
- "I spent 6 months creating this, and..."
- "Watch what happens when..."
- "Nobody believed this shot was possible..."
- "This one frame took 8 hours to light..."

Call-to-Actions:
- "What did you feel at the end? Tell me in the comments 👇"
- "Which shot was your favorite? Comment a timestamp ⏱️"
- "Tag someone who needs to see this 🎬"
- "Should I share more BTS? Let me know! 📽️"
- "What should I make next? Comment your ideas ⬇️"

POSTING SCHEDULE:

Week 1: Build anticipation
- Day 1: Teaser clip (15-30s)
- Day 3: Behind-the-scenes photo carousel
- Day 5: "Coming Soon" announcement with poster
- Day 7: Full release with premiere

Week 2: Maximize reach
- Day 8: Repost with different caption angle
- Day 10: Favorite scene clip
- Day 12: Behind-the-scenes video
- Day 14: Thank you post with stats

Ongoing:
- Share to Stories daily
- Respond to ALL comments in first 2 hours
- Cross-post to all platforms with optimized formats
- Create reaction/breakdown content

PLATFORM-SPECIFIC NOTES:

YouTube:
- Upload full film
- Create chapters for key moments
- Pin comment with context/story
- Respond to comments frequently
- Create playlist with related content

Instagram:
- Post full film to Feed
- Share 15-60s clips to Reels
- Stories: BTS, stills, polls, Q&A
- Carousel posts for stills/BTS photos

TikTok:
- 15-60s impactful clips
- BTS with trending audio
- "Story time" explaining moments
- Duet/Stitch enabled

Twitter/X:
- Thread breaking down creation
- GIFs of best moments
- Links to full film
- Engage with film community

THUMBNAIL TEXT (if using text):
- "This Changed Everything"
- "${extractTitle(idea)}"
- "A Story of [Theme]"
- "Watch Until The End"
- "You Need To See This"

Keep text minimal, make sure it's readable at small sizes.`;
}

// Helper functions
function extractTitle(idea: string): string {
  const words = idea.split(" ").slice(0, 4);
  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")
    .replace(/[.,!?]$/, "");
}

function extractLogline(idea: string): string {
  return `When an unexpected event disrupts their world, a determined protagonist must overcome extraordinary challenges and face their deepest fears to ${idea
    .split(" ")
    .slice(-6)
    .join(" ")}.`;
}

function determineGenre(idea: string): string {
  const lowerIdea = idea.toLowerCase();
  if (
    lowerIdea.includes("space") ||
    lowerIdea.includes("future") ||
    lowerIdea.includes("alien")
  )
    return "Science Fiction/Drama";
  if (lowerIdea.includes("love") || lowerIdea.includes("romance"))
    return "Romance/Drama";
  if (lowerIdea.includes("mystery") || lowerIdea.includes("detective"))
    return "Mystery/Thriller";
  if (lowerIdea.includes("funny") || lowerIdea.includes("comedy"))
    return "Comedy/Drama";
  return "Drama/Adventure";
}
