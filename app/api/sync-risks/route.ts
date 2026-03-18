import { NextResponse } from 'next/server';
import { firecrawlSearch } from '@/lib/firecrawl';
import { classifyRisk } from '@/lib/azure';
import { supabase } from '@/lib/supabase';
import { broadcastRiskAlert } from '@/lib/telegram';

export async function POST(req: Request) {
  try {
    const { corridor, category } = await req.json();

    // 1. Search for news on this corridor and category
    const searchQuery = `Latest biosecurity or regulatory shipping news for ${category} from ${corridor}`;
    const searchResults = await firecrawlSearch(searchQuery);

    if (!searchResults || !searchResults.data || searchResults.data.length === 0) {
      return NextResponse.json({ message: "No news found for this specific query." });
    }

    // 2. Extract context from search results (combining top results)
    const context = searchResults.data.slice(0, 3).map((r: any) => r.snippet).join("\n\n");

    // 3. Classify risk using Azure OpenAI
    const riskAnalysis = await classifyRisk(context);

    if (riskAnalysis) {
      // 4. Save to Supabase (Alerts table)
      const { data, error } = await supabase
        .from('alerts')
        .insert([{
          title: `New ${riskAnalysis.type} Risk Detected`,
          type: riskAnalysis.type,
          hs_code: category, // Assuming category as placeholder for HS code
          corridor: corridor,
          risk_level: riskAnalysis.risk_level,
          cause: riskAnalysis.cause,
          status: 'active'
        }]);

      if (error) throw error;

      // 5. Broadcast to Telegram (Alert next person)
      if (riskAnalysis.risk_level === 'High' || riskAnalysis.risk_level === 'Medium') {
        await broadcastRiskAlert(riskAnalysis, corridor);
      }

      return NextResponse.json({ 
        message: "Risk detected and alerts sent.",
        analysis: riskAnalysis 
      });
    }

    return NextResponse.json({ message: "No significant risk detected." });

  } catch (error: any) {
    console.error('Sync risk error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
