import { useLocation } from 'wouter';
import { ArrowRight, Zap, Target, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-carbon-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-carbon-950 bg-opacity-80 backdrop-blur-md border-b border-carbon-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-racing-red rounded-lg flex items-center justify-center">
              <span className="text-white font-display font-bold">T</span>
            </div>
            <span className="font-display font-bold text-xl text-carbon-100">TrackStack</span>
          </div>
          <button
            onClick={() => navigate('/app')}
            className="px-6 py-2 bg-racing-red hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
          >
            Launch App
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-carbon-100 mb-6 leading-tight">
            Your sponsors expect visibility
          </h1>
          <p className="text-xl md:text-2xl text-carbon-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            TrackStack generates a week of sponsor-optimized social content from your race results. Every post naturally features your sponsors. Prove ROI to the people funding your team.
          </p>
          <button
            onClick={() => navigate('/app')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-racing-red hover:bg-red-700 text-white font-semibold rounded-lg transition-all hover:gap-3"
          >
            Generate Content Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-carbon-900 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-carbon-100">
            Built for racing teams
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-xl">
              <div className="w-12 h-12 bg-racing-red bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-racing-red" />
              </div>
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-3">7 Days of Content</h3>
              <p className="text-carbon-400 leading-relaxed">
                Race recap, behind-the-scenes, sponsor spotlights, driver profiles, and more. One week of varied, engaging content ready to post.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-8 rounded-xl">
              <div className="w-12 h-12 bg-racing-blue bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-racing-blue" />
              </div>
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-3">Sponsor Integrated</h3>
              <p className="text-carbon-400 leading-relaxed">
                Every piece naturally features your sponsors. Tags, mentions, and visibility built in. Show sponsors exactly what they're getting.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-8 rounded-xl">
              <div className="w-12 h-12 bg-racing-gold bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-racing-gold" />
              </div>
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-3">All Platforms</h3>
              <p className="text-carbon-400 leading-relaxed">
                Instagram, TikTok, Facebook, LinkedIn, Twitter, Email, and Blog. Platform-specific formatting. Copy and post in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-12 text-carbon-100">
            How it works
          </h2>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-racing-red text-white font-display font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-carbon-100 mb-2">Input Your Race</h3>
                <p className="text-carbon-400">Tell us your team, drivers, series, race results, and sponsors. Takes 2 minutes.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-racing-blue text-white font-display font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-carbon-100 mb-2">AI Generates Content</h3>
                <p className="text-carbon-400">TrackStack creates 7 days of sponsor-optimized posts across all platforms. Each piece is unique and platform-specific.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-racing-gold text-carbon-950 font-display font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-carbon-100 mb-2">Copy and Post</h3>
                <p className="text-carbon-400">One-click copy buttons. Paste directly into your social media. Done. Your sponsors are visible all week.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-carbon-900 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-carbon-100">
            Simple pricing
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Tier 1 */}
            <div className="glass p-8 rounded-xl flex flex-col">
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-2">Single Driver</h3>
              <p className="text-carbon-400 mb-6">For drivers managing their own brand</p>
              <div className="mb-6">
                <span className="text-5xl font-display font-bold text-racing-red">$99</span>
                <span className="text-carbon-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-red mt-1">+</span> 7 days of content per race
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-red mt-1">+</span> All platforms included
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-red mt-1">+</span> Sponsor integration
                </li>
              </ul>
              <button
                onClick={() => navigate('/app')}
                className="w-full px-6 py-3 border border-racing-red text-racing-red hover:bg-racing-red hover:text-white font-semibold rounded-lg transition-all"
              >
                Get Started
              </button>
            </div>

            {/* Tier 2 - Featured */}
            <div className="glass p-8 rounded-xl flex flex-col border-2 border-racing-red relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-racing-red text-white px-4 py-1 rounded-full text-sm font-semibold">Most Popular</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-2">Full Team</h3>
              <p className="text-carbon-400 mb-6">For teams with multiple drivers</p>
              <div className="mb-6">
                <span className="text-5xl font-display font-bold text-racing-blue">$249</span>
                <span className="text-carbon-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-blue mt-1">+</span> Unlimited drivers
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-blue mt-1">+</span> 7 days per race per driver
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-blue mt-1">+</span> Team branding options
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-blue mt-1">+</span> Priority support
                </li>
              </ul>
              <button
                onClick={() => navigate('/app')}
                className="w-full px-6 py-3 bg-racing-blue hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
              >
                Get Started
              </button>
            </div>

            {/* Tier 3 */}
            <div className="glass p-8 rounded-xl flex flex-col">
              <h3 className="text-2xl font-display font-bold text-carbon-100 mb-2">Agency</h3>
              <p className="text-carbon-400 mb-6">For agencies managing multiple teams</p>
              <div className="mb-6">
                <span className="text-5xl font-display font-bold text-racing-gold">$499</span>
                <span className="text-carbon-400">/month</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-gold mt-1">+</span> Unlimited teams
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-gold mt-1">+</span> Unlimited drivers
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-gold mt-1">+</span> Custom branding
                </li>
                <li className="text-carbon-300 flex items-start gap-2">
                  <span className="text-racing-gold mt-1">+</span> Dedicated account manager
                </li>
              </ul>
              <button
                onClick={() => navigate('/app')}
                className="w-full px-6 py-3 border border-racing-gold text-racing-gold hover:bg-racing-gold hover:text-carbon-950 font-semibold rounded-lg transition-all"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-carbon-100">
            Ready to prove sponsor ROI?
          </h2>
          <p className="text-xl text-carbon-400 mb-8">
            Generate your first week of content in minutes. No credit card required.
          </p>
          <button
            onClick={() => navigate('/app')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-racing-red hover:bg-red-700 text-white font-semibold rounded-lg transition-all hover:gap-3"
          >
            Start Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-carbon-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-carbon-500">
          <p>TrackStack. Sponsor visibility, on demand.</p>
        </div>
      </footer>
    </div>
  );
}
