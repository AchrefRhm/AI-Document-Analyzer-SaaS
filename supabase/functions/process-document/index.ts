import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ProcessDocumentRequest {
  documentId: string;
  filePath: string;
  fileName: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const token = authHeader.replace("Bearer ", "");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") || "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const payload: ProcessDocumentRequest = await req.json();

    // Download file from storage
    const { data: fileData, error: downloadError } = await supabase.storage
      .from("documents")
      .download(payload.filePath);

    if (downloadError) {
      throw downloadError;
    }

    // Process the document
    const buffer = await fileData.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    // Simulate document processing (extract text, generate summary, etc.)
    let extractedContent = "";
    let summary = "";
    let keyPoints = [];

    if (payload.fileName.endsWith(".pdf")) {
      // For demo: simulate PDF text extraction
      extractedContent = `PDF Document: ${payload.fileName}\n\nThis is extracted content from the PDF file. In a production environment, you would use a PDF parsing library like pdfjs to extract text.`;
      summary =
        "This PDF document contains important information about the subject matter. The key findings suggest multiple important points of consideration.";
      keyPoints = [
        "Key finding 1: Important data point",
        "Key finding 2: Critical insight",
        "Key finding 3: Actionable recommendation",
      ];
    } else if (payload.fileName.endsWith(".docx")) {
      // For demo: simulate DOCX text extraction
      extractedContent = `Word Document: ${payload.fileName}\n\nThis is extracted content from the DOCX file. In production, use docx parsing libraries to extract text and formatting.`;
      summary =
        "This document provides a comprehensive overview with structured information and recommendations.";
      keyPoints = [
        "Word document insight 1",
        "Word document insight 2",
        "Word document insight 3",
      ];
    }

    // Update document with processing results
    const { error: updateError } = await supabase
      .from("documents")
      .update({
        status: "completed",
        summary: summary,
        extracted_content: extractedContent,
        key_points: keyPoints,
        highlighted_sections: [
          {
            type: "important",
            text: "Key sections have been identified",
            index: 0,
          },
        ],
        updated_at: new Date().toISOString(),
      })
      .eq("id", payload.documentId);

    if (updateError) {
      throw updateError;
    }

    // Log the processing in credits_transactions
    const { data: doc } = await supabase
      .from("documents")
      .select("user_id")
      .eq("id", payload.documentId)
      .single();

    if (doc) {
      await supabase.from("credits_transactions").insert({
        user_id: doc.user_id,
        amount: -10,
        type: "usage",
        description: `Document processing: ${payload.fileName}`,
        related_document_id: payload.documentId,
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        documentId: payload.documentId,
        status: "completed",
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error processing document:", error);

    return new Response(
      JSON.stringify({
        error: error.message || "Failed to process document",
      }),
      {
        status: 400,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
