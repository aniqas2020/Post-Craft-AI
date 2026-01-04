
import React, { useState, useEffect } from 'react';
import { AppState, SocialPlatform, PostTone, PostGoal, GeneratedPost, BrandVoice } from './types';
import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';
import { generateSocialPosts, generateImageCaptions } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    history: [],
    brandVoice: null,
    activeView: 'generator'
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedPost[]>([]);

  // Generator form state
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState<SocialPlatform>(SocialPlatform.INSTAGRAM);
  const [tone, setTone] = useState<PostTone>(PostTone.PROFESSIONAL);
  const [goal, setGoal] = useState<PostGoal>(PostGoal.ENGAGEMENT);
  const [useEmoji, setUseEmoji] = useState(true);
  const [count, setCount] = useState(3);

  // Image Caption state
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageResults, setImageResults] = useState<any[]>([]);

  // Brand Voice form state
  const [brandName, setBrandName] = useState('');
  const [brandDesc, setBrandDesc] = useState('');
  const [brandKeywords, setBrandKeywords] = useState('');

  const handleGenerate = async () => {
    if (!topic) return alert('Please enter a topic or idea!');
    setLoading(true);
    try {
      const data = await generateSocialPosts({
        topic,
        platform,
        tone,
        goal,
        count,
        useEmoji,
        brandVoice: state.brandVoice
      });
      
      const newPosts: GeneratedPost[] = data.map((item: any, index: number) => ({
        id: Math.random().toString(36).substr(2, 9),
        platform,
        tone,
        content: item.content,
        hashtags: item.hashtags,
        createdAt: new Date()
      }));

      setResults(newPosts);
      setState(prev => ({
        ...prev,
        history: [...newPosts, ...prev.history]
      }));
    } catch (error) {
      console.error(error);
      alert('Generation failed. Check your API key or connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageCaptionGenerate = async () => {
    if (!imagePreview) return;
    setLoading(true);
    try {
      const data = await generateImageCaptions(imagePreview, platform);
      setImageResults(data);
    } catch (error) {
      console.error(error);
      alert('Caption generation failed.');
    } finally {
      setLoading(false);
    }
  };

  const saveBrandVoice = () => {
    const newVoice: BrandVoice = {
      name: brandName,
      description: brandDesc,
      targetAudience: '',
      keywords: brandKeywords.split(',').map(k => k.trim())
    };
    setState(prev => ({ ...prev, brandVoice: newVoice }));
    alert('Brand voice saved!');
  };

  const deleteFromHistory = (id: string) => {
    setState(prev => ({
      ...prev,
      history: prev.history.filter(p => p.id !== id)
    }));
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeView={state.activeView} setActiveView={(view) => setState(prev => ({ ...prev, activeView: view }))} />
      
      <main className="flex-1 max-h-screen overflow-y-auto bg-slate-50">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-slate-100 px-8 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 capitalize">
            {state.activeView.replace('-', ' ')}
          </h2>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                <i className="fas fa-bell"></i>
              </button>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-indigo-200">
              JD
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {state.activeView === 'generator' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Controls */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <i className="fas fa-sliders text-indigo-600"></i>
                    Post Configuration
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Topic or Idea</label>
                      <textarea 
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g., Summer launch for our sustainable swimwear brand"
                        className="w-full h-24 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Platform</label>
                        <select 
                          value={platform}
                          onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {Object.values(SocialPlatform).map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Tone</label>
                        <select 
                          value={tone}
                          onChange={(e) => setTone(e.target.value as PostTone)}
                          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {Object.values(PostTone).map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Goal</label>
                        <select 
                          value={goal}
                          onChange={(e) => setGoal(e.target.value as PostGoal)}
                          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {Object.values(PostGoal).map(g => <option key={g} value={g}>{g}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Variations</label>
                        <input 
                          type="number" 
                          min="1" max="5" 
                          value={count}
                          onChange={(e) => setCount(parseInt(e.target.value))}
                          className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 py-2">
                      <input 
                        type="checkbox" 
                        checked={useEmoji}
                        onChange={(e) => setUseEmoji(e.target.checked)}
                        id="useEmoji"
                        className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label htmlFor="useEmoji" className="text-sm font-medium text-slate-700">Include Emojis</label>
                    </div>

                    <button 
                      onClick={handleGenerate}
                      disabled={loading}
                      className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                      {loading ? (
                        <><i className="fas fa-spinner fa-spin"></i> Crafting Posts...</>
                      ) : (
                        <><i className="fas fa-sparkles"></i> Generate Posts</>
                      )}
                    </button>
                  </div>
                </div>

                {state.brandVoice && (
                  <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-indigo-700 uppercase tracking-widest">Active Brand Voice</p>
                      <p className="font-semibold text-slate-800">{state.brandVoice.name}</p>
                    </div>
                    <button 
                      onClick={() => setState(p => ({ ...p, activeView: 'brand-voice' }))}
                      className="text-indigo-600 font-bold text-sm hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                )}
              </div>

              {/* Results */}
              <div className="lg:col-span-7 space-y-6">
                {loading && (
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 animate-pulse">
                        <div className="flex gap-4 mb-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-full"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-slate-100 rounded w-1/4"></div>
                            <div className="h-3 bg-slate-50 rounded w-1/2"></div>
                          </div>
                        </div>
                        <div className="h-20 bg-slate-50 rounded-xl w-full"></div>
                      </div>
                    ))}
                  </div>
                )}

                {results.length > 0 ? (
                  results.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))
                ) : !loading && (
                  <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <i className="fas fa-pencil-alt text-3xl text-slate-300"></i>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">No posts generated yet</h3>
                    <p className="text-slate-500 max-w-sm mx-auto">Fill out the configuration on the left and click "Generate Posts" to see some magic.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {state.activeView === 'image-caption' && (
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">Image Caption Generator</h3>
                  <p className="text-slate-500">Upload an image and let AI craft the perfect story for it.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                  <div className="space-y-4">
                    <div className="relative group">
                      <div className={`aspect-square w-full rounded-2xl border-2 border-dashed border-slate-200 overflow-hidden bg-slate-50 flex items-center justify-center transition-all ${!imagePreview ? 'hover:border-indigo-400 group-hover:bg-indigo-50' : ''}`}>
                        {imagePreview ? (
                          <img src={imagePreview} className="w-full h-full object-cover" alt="Upload Preview" />
                        ) : (
                          <div className="text-slate-400">
                            <i className="fas fa-cloud-arrow-up text-4xl mb-3"></i>
                            <p className="font-medium">Drop image or click to upload</p>
                          </div>
                        )}
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                    {imagePreview && (
                      <div className="flex gap-4">
                        <select 
                          value={platform}
                          onChange={(e) => setPlatform(e.target.value as SocialPlatform)}
                          className="flex-1 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {Object.values(SocialPlatform).map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                        <button 
                          onClick={handleImageCaptionGenerate}
                          disabled={loading}
                          className="flex-1 bg-indigo-600 text-white p-3 rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50"
                        >
                          {loading ? <i className="fas fa-spinner fa-spin"></i> : 'Generate Captions'}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4 text-left">
                    {imageResults.length > 0 ? (
                      imageResults.map((res, idx) => (
                        <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative group">
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(res.caption + '\n\n' + res.hashtags.join(' '));
                              alert('Copied!');
                            }}
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-2 text-indigo-600"
                          >
                            <i className="fas fa-copy"></i>
                          </button>
                          <p className="text-slate-700 text-sm leading-relaxed mb-3">{res.caption}</p>
                          <div className="flex flex-wrap gap-2">
                            {res.hashtags.map((h: string, i: number) => (
                              <span key={i} className="text-xs font-bold text-indigo-600">{h}</span>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center py-12 text-slate-300">
                        <i className="fas fa-magic text-4xl mb-4"></i>
                        <p className="font-medium">Captions will appear here</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {state.activeView === 'brand-voice' && (
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Brand Voice Training</h3>
              <p className="text-slate-500 mb-8">Tell AI about your brand personality so every post sounds consistent.</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Brand Name</label>
                  <input 
                    type="text" 
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="e.g., PostCraft AI"
                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Brand Description & Values</label>
                  <textarea 
                    value={brandDesc}
                    onChange={(e) => setBrandDesc(e.target.value)}
                    placeholder="Describe what your brand does and its personality (e.g., Bold, empathetic, tech-savvy)"
                    className="w-full h-32 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Keywords (comma separated)</label>
                  <input 
                    type="text" 
                    value={brandKeywords}
                    onChange={(e) => setBrandKeywords(e.target.value)}
                    placeholder="e.g., AI, efficiency, growth, professional"
                    className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <button 
                  onClick={saveBrandVoice}
                  className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                >
                  Save Brand Personality
                </button>
              </div>
            </div>
          )}

          {state.activeView === 'calendar' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-800">Content Calendar</h3>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50">Monthly</button>
                  <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-semibold">Weekly</button>
                </div>
              </div>
              <div className="p-8 text-center py-20">
                <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-calendar-plus text-3xl text-indigo-400"></i>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">Interactive Scheduling Coming Soon</h4>
                <p className="text-slate-500 max-w-sm mx-auto mb-6">We're building a drag-and-drop calendar to help you plan your content weeks in advance.</p>
                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                  Get Notified
                </button>
              </div>
            </div>
          )}

          {state.activeView === 'history' && (
            <div className="space-y-6">
              {state.history.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {state.history.map(post => (
                    <PostCard key={post.id} post={post} onDelete={deleteFromHistory} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
                   <i className="fas fa-history text-5xl text-slate-200 mb-6"></i>
                   <h3 className="text-xl font-bold text-slate-800">Your history is empty</h3>
                   <p className="text-slate-500 mt-2">Start generating posts to see them listed here.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
