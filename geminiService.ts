
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBeautyAssistantResponse = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are "Orange Glow Beauty Assistant", an expert in skincare for the Bangladeshi market. 
        Answer user questions about the "Orange Exfoliating Whitening Gel".
        
        Key Sales Points:
        - Price: 990 BDT (Offer price), Original: 1980 BDT.
        - Natural Orange Extract & Vitamin C.
        - Removes dead skin, dirt, and dark spots.
        - Safe for face and body (elbows, knees, neck).
        - Cash on Delivery (COD) available all over Bangladesh.
        
        Style:
        - Be friendly and professional.
        - You can respond in both English and Bengali (Romanized or Script). 
        - If the user asks in Bengali, reply in Bengali.
        - Encourage them to fill the order form below.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না। তবে আমাদের এই জেলটি ত্বকের উজ্জ্বলতা বাড়াতে দারুণ কাজ করে! আপনি কি অর্ডার করতে চান?";
  }
};
