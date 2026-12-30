// The narrators that come with the kit: "voice": { "style": "storyteller" }. The text is what the narrator is told about itself,
// `first` are the takes to begin with, `pitch` where the voice should lie, in Hz, `small` its voices on a computer that can only run the small narrator.
/** Who reads the film. A voice that somebody else has read is no voice for it, even when the words are the same. */
export const reader = (v) => [v?.style ?? 'documentary', v?.engine ?? '', v?.file ?? ''].join(' | ');
export const VOICES = {
  documentary: { about: 'a calm man, thoughtful and precise', first: [59, 11, 23, 97], pitch: [60, 170], small: ['bm_george', 'bm_lewis', 'bm_daniel', 'bm_fable', 'am_michael', 'am_fenrir'],
    text: 'Studio voice-over for a premium technology film. A man in his late thirties, mid-low resonant voice, British English. Thoughtful, understated, precise, quiet authority, measured pace, as in a science documentary. Never salesy.' },
  storyteller: { about: 'a warm woman, who tells a true story', first: [71, 31, 97, 23], pitch: [130, 215], small: ['bf_emma', 'bf_isabella', 'af_heart', 'af_bella'],
    text: 'Studio voice-over for a fine documentary film. A woman in her late forties, warm, low, clear voice, British English. Calm and wise, close to the microphone, as if telling a true story to one person, measured pace. Never salesy.' },
  friend: { about: 'a bright young woman with a smile', first: [83, 71, 23, 59], pitch: [180, 300], small: ['af_heart', 'af_bella', 'bf_emma', 'bf_isabella'],
    text: 'Studio voice-over for a charming short film. A woman around thirty, clear, natural, bright voice with a smile in it, American English. Relaxed and curious, like a friend who has something good to tell, easy pace. Never salesy, never childish.' },
  trailer: { about: 'a deep, powerful man, as in a cinema trailer', first: [71, 97, 31, 23], pitch: [60, 150], small: ['am_fenrir', 'am_michael', 'bm_george', 'bm_lewis'],
    text: 'Studio voice-over for a cinematic film trailer. A man in his late forties, deep, powerful, resonant voice, American English. Intense but controlled, every word has weight, slow and certain. Never shouting, never salesy.' },
};
