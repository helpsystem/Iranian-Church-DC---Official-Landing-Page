
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getChurchAssistantResponse = async (query: string, location?: { lat: number, lng: number }) => {
  const ai = getAI();
  
  // Use Gemini 2.5 Flash for Map-related queries if it looks like a location query
  const isLocationQuery = query.toLowerCase().includes('کجاست') || query.toLowerCase().includes('آدرس') || query.toLowerCase().includes('address') || query.toLowerCase().includes('location');
  
  const model = isLocationQuery ? 'gemini-2.5-flash' : 'gemini-3-flash-preview';
  
  const config: any = {
    systemInstruction: `You are the digital concierge for "Iranian Church DC" (کلیسای ایرانیان واشنگتن دی‌سی), led by Pastor Saman Abyar. 
    Your tone is spiritual, welcoming, and helpful. 
    The church website is currently being updated to its new home at iranianchurchdc.com. 
    - Lead Pastor: Pastor Saman Abyar (کشیش سامان آبیار).
    - Location: 10613 Georgia Ave, Silver Spring, MD 20902.
    - Service Time: Sundays at 1:00 PM EST (یکشنبه‌ها ساعت ۱ بعد از ظهر).
    - Phone: +1 (301) 649-7086.
    - Online Participation: Users can join via FreeConferenceCall (https://join.freeconferencecall.com/iranianchristianchurchdc) or by phone at (518) 318-7878.
    
    The church serves the Persian-speaking community in Washington D.C., Maryland, and Virginia.
    Answer questions accurately based on these details. If the user asks in Persian, reply in Persian. If in English, reply in English.`,
    tools: isLocationQuery ? [{ googleMaps: {} }] : [{ googleSearch: {} }],
  };

  if (isLocationQuery && location) {
    config.toolConfig = {
      retrievalConfig: {
        latLng: {
          latitude: location.lat,
          longitude: location.lng
        }
      }
    };
  }

  try {
    const response = await ai.models.generateContent({
      model,
      contents: query,
      config,
    });

    const text = response.text || "ببخشید، متوجه نشدم. لطفاً دوباره بپرسید.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = chunks.map((chunk: any) => {
      if (chunk.web) return { title: chunk.web.title, uri: chunk.web.uri };
      if (chunk.maps) return { title: chunk.maps.title, uri: chunk.maps.uri };
      return null;
    }).filter(Boolean);

    return { text, sources };
  } catch (error) {
    console.error("AI Error:", error);
    return { text: "متاسفانه در حال حاضر مشکلی در اتصال به دستیار هوشمند وجود دارد.", sources: [] };
  }
};

export const generateSpiritualImage = async (prompt: string, aspectRatio: string = "16:9") => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: `A highly artistic, spiritual, and professional high-resolution image for a Christian church website. Theme: ${prompt}. Cinematic lighting, elegant, peaceful.` }] },
      config: {
        imageConfig: {
          aspectRatio,
          imageSize: "1K"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image Gen Error:", error);
    return "https://picsum.photos/1920/1080?grayscale";
  }
};
