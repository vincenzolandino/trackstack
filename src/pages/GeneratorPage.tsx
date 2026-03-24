import { useState } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Copy, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface RaceData {
  teamName: string;
  driverNames: string;
  series: string;
  eventName: string;
  trackName: string;
  raceResult: string;
  sponsors: string;
  teamColors: string;
  notes: string;
}

interface GeneratedContent {
  instagram: string;
  tiktok: string;
  facebook: string;
  linkedin: string;
  twitter: string;
  email: string;
  blog: string;
}

export default function GeneratorPage() {
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const [raceData, setRaceData] = useState<RaceData>({
    teamName: '',
    driverNames: '',
    series: 'IMSA',
    eventName: '',
    trackName: '',
    raceResult: '',
    sponsors: '',
    teamColors: '',
    notes: '',
  });
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRaceData(prev => ({ ...prev, [name]: value }));
  };

  const generateMockContent = (): GeneratedContent => {
    const team = raceData.teamName || 'Racing Team';
    const drivers = raceData.driverNames || 'Driver';
    const event = raceData.eventName || 'Race Event';
    const track = raceData.trackName || 'Track';
    const result = raceData.raceResult || '1st place';
    const sponsors = raceData.sponsors ? raceData.sponsors.split(',').map(s => s.trim()).slice(0, 3) : ['Sponsor'];

    const sponsorMentions = sponsors.map(s => `@${s.replace(/\s+/g, '')}`).join(' ');
    const sponsorHashtags = sponsors.map(s => `#${s.replace(/\s+/g, '')}`).join(' ');

    return {
      instagram: `🏁 What a race at ${track}!\n\nFinished ${result} with an incredible effort from ${drivers}. Huge thanks to our partners making this possible: ${sponsorMentions}\n\nCouldn't do it without you. See you next weekend.\n\n${sponsorHashtags} #Racing #${raceData.series}`,
      
      tiktok: `[OPENING: Onboard footage]\nVoiceover: "${team} just finished ${result} at ${track}"\n\n[SHOW: Pit crew, driver celebration]\nVoiceover: "Thanks to ${sponsors[0]} and our whole team"\n\n[CLOSING: Team celebration]\nText: "Next race: [DATE]"\nHashtag: #${raceData.series}Racing`,
      
      facebook: `🏆 Race Report: ${event}\n\nWhat a weekend at ${track}. ${drivers} and the ${team} brought everything to the track and finished ${result}.\n\nThis result wouldn't be possible without the support of ${sponsorMentions}. Their commitment to excellence matches ours.\n\nThank you to everyone who supported us this weekend. We're already focused on next race.\n\n${sponsorHashtags}`,
      
      linkedin: `Professional motorsport demands precision, teamwork, and partnership. This weekend at ${track}, the ${team} demonstrated exactly that.\n\nFinishing ${result} at ${event} required coordination across every department. Special recognition to ${sponsors[0]} and our partners who understand the value of motorsport marketing.\n\nOur sponsors gain authentic visibility through competition. Every race is a platform to showcase their brands to passionate fans.\n\nLooking ahead to our next event. ${sponsorMentions}`,
      
      twitter: `🏁 ${team} finishes ${result} at ${track}\n\n${drivers} delivered today. ${event} complete.\n\nThanks to ${sponsorMentions} for making this possible.\n\n${sponsorHashtags} #${raceData.series}`,
      
      email: `Subject: ${team} Race Report: ${event}\n\n---\n\nDear Supporters,\n\nWe wanted to share this weekend's results from ${track}.\n\n${drivers} and the ${team} finished ${result} at ${event}. It was a competitive race that showcased the skill and dedication of our entire operation.\n\nThis success reflects the support of our partners: ${sponsors.join(', ')}. Their commitment to motorsport marketing and brand visibility is exactly why we work together.\n\nWe're already preparing for our next event. Thank you for following along.\n\nBest regards,\n${team}`,
      
      blog: `# Race Report: ${event} at ${track}\n\n## The Weekend\n\nThe ${team} competed at ${track} this weekend in the ${raceData.series} series. ${drivers} piloted the car to a ${result} finish in a competitive field.\n\n## Performance\n\nOur preparation paid off. The team executed the strategy flawlessly, and the drivers delivered when it mattered.\n\n## Partnership\n\nThis result wouldn't happen without our partners. ${sponsors.join(', ')} provide the resources and support that allow us to compete at this level. Their brands are visible throughout our operation, from the car to the paddock to our digital presence.\n\nMotorsport marketing works because it's authentic. Fans see these brands in real competition, not just in advertising.\n\n## Next Event\n\nWe're already focused on our next race. More content coming soon.\n\n---\n\n${sponsorHashtags}`
    };
  };

  const handleGenerate = async () => {
    if (!raceData.teamName || !raceData.driverNames || !raceData.eventName) {
      toast.error('Please fill in team name, driver name(s), and event name');
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const content = generateMockContent();
      setGeneratedContent(content);
      toast.success('Content generated successfully!');
      
      console.log('[Analytics] Content generated', {
        timestamp: new Date().toISOString(),
        series: raceData.series,
        sponsors: raceData.sponsors.split(',').length,
      });
    } catch (error) {
      toast.error('Failed to generate content');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedField(null), 2000);
    
    console.log('[Analytics] Content copied', {
      timestamp: new Date().toISOString(),
      field,
    });
  };

  const contentItems = [
    { key: 'instagram', label: 'Instagram', icon: '📸' },
    { key: 'tiktok', label: 'TikTok', icon: '🎵' },
    { key: 'facebook', label: 'Facebook', icon: '👥' },
    { key: 'linkedin', label: 'LinkedIn', icon: '💼' },
    { key: 'twitter', label: 'Twitter/X', icon: '𝕏' },
    { key: 'email', label: 'Email', icon: '✉️' },
    { key: 'blog', label: 'Blog Post', icon: '📝' },
  ];

  return (
    <div className="min-h-screen bg-carbon-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-carbon-950 bg-opacity-90 backdrop-blur-md border-b border-carbon-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-carbon-400 hover:text-carbon-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-racing-red rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold">T</span>
            </div>
            <span className="font-display font-bold text-lg text-carbon-100">TrackStack</span>
          </div>
          <div className="text-sm text-carbon-500">
            Race Content Generator
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!generatedContent ? (
          <>
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-carbon-100 mb-4">
                Generate Your Race Content
              </h1>
              <p className="text-lg text-carbon-400">
                Fill in your race details. We'll create 7 days of sponsor-optimized content across all platforms.
              </p>
            </div>

            <div className="glass p-8 rounded-xl mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Team Name *</label>
                  <input
                    type="text"
                    name="teamName"
                    value={raceData.teamName}
                    onChange={handleInputChange}
                    placeholder="e.g., Porsche Penske Motorsports"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Driver Name(s) *</label>
                  <input
                    type="text"
                    name="driverNames"
                    value={raceData.driverNames}
                    onChange={handleInputChange}
                    placeholder="e.g., Dane Cameron, Felipe Nasr"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Series</label>
                  <select
                    name="series"
                    value={raceData.series}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 focus:outline-none focus:border-racing-red"
                  >
                    <option>IMSA</option>
                    <option>IndyCar</option>
                    <option>NASCAR</option>
                    <option>GT World Challenge</option>
                    <option>Formula Regional</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Event Name *</label>
                  <input
                    type="text"
                    name="eventName"
                    value={raceData.eventName}
                    onChange={handleInputChange}
                    placeholder="e.g., Rolex 24 at Daytona"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Track Name</label>
                  <input
                    type="text"
                    name="trackName"
                    value={raceData.trackName}
                    onChange={handleInputChange}
                    placeholder="e.g., Daytona International Speedway"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Team Colors</label>
                  <input
                    type="text"
                    name="teamColors"
                    value={raceData.teamColors}
                    onChange={handleInputChange}
                    placeholder="e.g., Red and white"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Race Result</label>
                  <input
                    type="text"
                    name="raceResult"
                    value={raceData.raceResult}
                    onChange={handleInputChange}
                    placeholder="e.g., 1st place, 3rd in class"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Sponsors (comma-separated)</label>
                  <input
                    type="text"
                    name="sponsors"
                    value={raceData.sponsors}
                    onChange={handleInputChange}
                    placeholder="e.g., Porsche, TAG Heuer, Shell"
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-carbon-100 mb-2">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={raceData.notes}
                    onChange={handleInputChange}
                    placeholder="Any other highlights or details to include..."
                    rows={3}
                    className="w-full px-4 py-2 bg-carbon-800 border border-carbon-700 rounded-lg text-carbon-100 placeholder-carbon-500 focus:outline-none focus:border-racing-red"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="mt-8 w-full px-6 py-4 bg-racing-red hover:bg-red-700 disabled:bg-carbon-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate 7 Days of Content'
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-4xl font-display font-bold text-carbon-100">Your Content</h2>
              <button
                onClick={() => setGeneratedContent(null)}
                className="px-6 py-2 border border-racing-red text-racing-red hover:bg-racing-red hover:text-white font-semibold rounded-lg transition-all"
              >
                Generate Another
              </button>
            </div>

            <div className="space-y-6">
              {contentItems.map((item) => (
                <div key={item.key} className="glass p-6 rounded-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="text-2xl font-display font-bold text-carbon-100">{item.label}</h3>
                    </div>
                    <button
                      onClick={() => handleCopy(generatedContent[item.key as keyof GeneratedContent], item.key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                        copiedField === item.key
                          ? 'bg-racing-red text-white'
                          : 'text-carbon-400 hover:text-racing-red hover:bg-carbon-800'
                      }`}
                    >
                      {copiedField === item.key ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="bg-carbon-800 bg-opacity-50 p-4 rounded-lg max-h-64 overflow-y-auto">
                    <p className="text-carbon-200 whitespace-pre-wrap text-sm leading-relaxed">
                      {generatedContent[item.key as keyof GeneratedContent]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
