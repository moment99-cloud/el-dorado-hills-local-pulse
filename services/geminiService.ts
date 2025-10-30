import { GoogleGenAI } from "@google/genai";
import { GEMINI_PROMPT } from '../constants';
import type { AppData, EventItem, NewsItem, GroundingSource } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

if (!API_KEY) {
    throw new Error("VITE_GEMINI_API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Parses the raw text response from Gemini into a structured AppData object.
 * The model is expected to return a JSON array followed by a human-readable summary.
 * This function handles responses where the JSON is wrapped in markdown code fences.
 * @param rawText The raw string response from the Gemini API.
 * @returns A structured object containing events, news, and a summary.
 */
function parseGeminiResponse(rawText: string): { events: EventItem[]; news: NewsItem[]; summary: string } {
    try {
        let jsonString: string;
        let summary: string;

        // The model may wrap the JSON in markdown backticks.
        const markdownRegex = /```(?:json)?\s*([\s\S]*?)\s*```/;
        const markdownMatch = rawText.match(markdownRegex);

        if (markdownMatch && markdownMatch[1]) {
            jsonString = markdownMatch[1];
            // Summary is the text after the markdown block
            summary = rawText.substring(rawText.indexOf(markdownMatch[0]) + markdownMatch[0].length).trim();
        } else {
            // If no markdown, find the first '[' and last ']'
            const jsonStartIndex = rawText.indexOf('[');
            const jsonEndIndex = rawText.lastIndexOf(']');

            if (jsonStartIndex === -1 || jsonEndIndex === -1 || jsonEndIndex < jsonStartIndex) {
                 // It's possible the model returned only text and no JSON if it couldn't find anything.
                 // Treat the whole response as the summary and return empty arrays.
                 if (!rawText.trim().startsWith('[')) {
                    return { events: [], news: [], summary: rawText.trim() };
                 }
                throw new Error("Could not find a valid JSON array in the response.");
            }

            jsonString = rawText.substring(jsonStartIndex, jsonEndIndex + 1);
            summary = rawText.substring(jsonEndIndex + 1).trim();
        }
        
        const items: (EventItem | NewsItem)[] = JSON.parse(jsonString);

        const events = items.filter((item): item is EventItem => item.type === 'event');
        const news = items.filter((item): item is NewsItem => item.type === 'news');

        if (!summary) {
           console.warn("The summary is missing from the response.");
        }

        return { events, news, summary: summary || "No summary was provided." };
    } catch (error) {
        console.error("Failed to parse Gemini response:", error);
        throw new Error("The data returned from the AI was in an unexpected format. Please try again.");
    }
}


export const fetchLocalNews = async (): Promise<AppData> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
                {
                    role: "user",
                    parts: [{ text: GEMINI_PROMPT }],
                },
            ],
            tools: [{ googleSearch: {} }],
        });

        const rawText = response.response?.text();

        if (!rawText) {
            throw new Error("The AI response did not contain any text.");
        }

        const { events, news, summary } = parseGeminiResponse(rawText);

        const groundingChunks = response.response?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const sources: GroundingSource[] = groundingChunks
            .map((chunk: any) => ({
                uri: chunk.web?.uri || '',
                title: chunk.web?.title || 'Untitled Source',
            }))
            .filter((source: GroundingSource) => source.uri);
        
        // Deduplicate sources
        const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());


        return { events, news, summary, sources: uniqueSources };

    } catch (error) {
        console.error("Error fetching from Gemini API:", error);
        if (error instanceof Error && error.message.includes('API key not valid')) {
          throw new Error('The provided API key is not valid. Please check your configuration.');
        }
        throw new Error("Failed to fetch local news. Please try again later.");
    }
};
