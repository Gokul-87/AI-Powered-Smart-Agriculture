import React, { useState } from "react";
import { Leaf, Search, Loader2, AlertCircle, Bug, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImageUploader from "@/components/ImageUploader";
import DetectionResult, { type PestResult } from "@/components/DetectionResult";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import heroPattern from "@/assets/hero-pattern.jpg";

const MOCK_RESULT: PestResult = {
  name: "Fall Armyworm (Spodoptera frugiperda)",
  confidence: 92,
  description:
    "A destructive caterpillar pest native to tropical regions. Larvae feed on over 80 plant species, with a strong preference for maize, rice, and sorghum. Identified by the inverted Y-shape on the head capsule.",
  damage:
    "Causes severe defoliation, bores into maize ears and stems, and can destroy entire fields within days if left unchecked. Yield losses of 20–70% have been reported in affected regions.",
  controls: [
    "Release Trichogramma wasps as egg parasitoids for biological control.",
    "Apply neem oil extract (3–5%) as a natural insecticide every 7 days.",
    "Use pheromone traps to monitor adult moth populations and time interventions.",
    "Intercrop with legumes or sunflower to disrupt pest host-finding behavior.",
    "Encourage natural predators like birds, spiders, and ground beetles in the field.",
  ],
};

type DetectionState = "idle" | "loading" | "result" | "error";

const Index = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [state, setState] = useState<DetectionState>("idle");
  const [result, setResult] = useState<PestResult | null>(null);

  const handleImageSelect = (file: File, previewUrl: string) => {
    setImageFile(file);
    setPreview(previewUrl);
    setState("idle");
    setResult(null);
  };

  const handleClear = () => {
    setImageFile(null);
    setPreview(null);
    setState("idle");
    setResult(null);
  };

  const handleDetect = () => {
    if (!imageFile) {
      setState("error");
      return;
    }
    setState("loading");
    // Simulate API call
    setTimeout(() => {
      setResult(MOCK_RESULT);
      setState("result");
    }, 2200);
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container flex h-14 items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Leaf className="h-5 w-5 text-primary" />
            <span>PestDetect</span>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Sprout className="h-4 w-4" />
            AI-Powered Crop Care
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <img
            src={heroPattern}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-[0.08]"
          />
          <div className="container relative py-16 sm:py-24">
            <div className="mx-auto max-w-2xl text-center">
              <div
                className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-leaf-light bg-leaf-light/50 px-4 py-1.5 text-xs font-semibold text-primary"
              >
                <Bug className="h-3.5 w-3.5" />
                Smart Pest Identification
              </div>
              <h1
                className="animate-fade-up mt-6 text-3xl font-bold leading-[1.1] sm:text-5xl"
                style={{ animationDelay: "80ms" }}
              >
                Protect your crops with{" "}
                <span className="text-gradient-leaf">AI detection</span>
              </h1>
              <p
                className="animate-fade-up mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg"
                style={{ animationDelay: "160ms" }}
              >
                Upload a photo of your affected crop and get instant pest
                identification, damage assessment, and eco-friendly treatment
                recommendations.
              </p>
            </div>
          </div>
        </section>

        {/* Upload & Detection */}
        <section className="container py-12 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-6">
            <ImageUploader
              onImageSelect={handleImageSelect}
              preview={preview}
              onClear={handleClear}
            />

            {/* Error */}
            {state === "error" && (
              <div className="animate-fade-up flex items-center gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Please upload an image before running detection.
              </div>
            )}

            {/* Detect button */}
            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={handleDetect}
              disabled={state === "loading"}
            >
              {state === "loading" ? (
                <>
                  <Loader2 className="animate-spin-slow" />
                  Analyzing image…
                </>
              ) : (
                <>
                  <Search />
                  Detect Pest
                </>
              )}
            </Button>

            {/* Results */}
            {state === "result" && result && (
              <DetectionResult result={result} />
            )}
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default Index;
