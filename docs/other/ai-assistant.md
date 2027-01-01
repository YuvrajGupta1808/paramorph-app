# AI Assistant

The AI Assistant is a chat beside your drawing. You write what you want in normal words, and the AI makes or changes the part for you.

It does not work out of the box. You need an API key from an AI company, which is a paid account. **We did not try its answers**, because we tested without a key. We checked the panel and its settings.

## AI Assistant

**What it does:** opens and closes the chat panel. The button is in the group Other, at the right end of the tabs Basic and Parametric.

**When you need it:** for a quick first version of a part, or when you do not know which tool to use.

**Steps:**

1. Click AI Assistant. Without a key, the settings open.
2. Choose the Provider and fill in the other fields.
3. Paste the API Key and click Save.
4. Write what you want, with sizes.

![The settings of the AI Assistant](../images/ai-settings.png)

| Field | What to enter |
| --- | --- |
| Provider | The kind of AI service: Anthropic API, Completions API or Responses API |
| Base URL | The web address of the service |
| Model | The name of the AI model |
| Thinking depth | How long the AI thinks before it answers. Leave it at Default |
| Context window | How much of the conversation it can remember. Leave it as it is |
| API Key | Your secret key |

**Example:** "Make a plate of 60 by 40 by 5 mm with two holes of 6 mm." Then check the sizes with [Measure](../basic/measure.md). An AI can be wrong.

**Watch out:**

- The panel opens by itself when you start, and covers part of the drawing. Click Cancel, then the `×`.
- The app itself forgets the key when you close or reload the page. The browser may ask to save it as a password. Do not accept this on a computer that others use.
- The chat is saved with the drawing, also in the `.cd` file. Everybody you send this file to can read it. Send a `.step` file if you do not want that.
- Your drawing and your words go to the AI company you choose. Ask the customer before you use it on a secret part.
- Never show your key to others, also not in a screenshot.
- Gemini is not in the list of providers.
