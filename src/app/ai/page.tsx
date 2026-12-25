import AiChat from "@/components/AiChat";
export default function AiPage() {
  return <div className="px-4 py-14"><h1 className="text-center text-4xl font-black">AI Project <span className="grad-text">Assistant</span></h1>
  <p className="mx-auto mt-2 max-w-xl text-center text-slate-300">Powered by an LLM when OPENAI_API_KEY is configured; otherwise a smart built-in recommender over the project catalogue answers instantly — free either way.</p><AiChat /></div>;
}
