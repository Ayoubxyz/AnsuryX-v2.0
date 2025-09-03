import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Flame, 
  Target, 
  Trophy, 
  Users, 
  Calendar, 
  CheckCircle, 
  Star,
  ArrowRight,
  Play,
  Zap,
  Heart,
  Brain,
  Shield
} from 'lucide-react';

export default function LandingPage() {
  const benefits = [
    {
      icon: <Brain className="w-8 h-8 text-purple-400" />,
      title: "Mental Clarity",
      description: "Develop unwavering focus and mental discipline through daily meditation and reflection practices."
    },
    {
      icon: <Heart className="w-8 h-8 text-red-400" />,
      title: "Physical Vitality",
      description: "Transform your body with consistent exercise, proper hydration, and mindful nutrition habits."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />,
      title: "Spiritual Growth",
      description: "Deepen your connection with the divine through prayer, scripture reading, and spiritual reflection."
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Unstoppable Energy",
      description: "Experience boundless energy and motivation as you build momentum through consistent daily actions."
    }
  ];

  const habits = [
    { icon: "🤲", name: "Prayer/Meditation", description: "15 minutes of spiritual connection" },
    { icon: "📖", name: "Scripture Reading", description: "Daily wisdom from sacred texts" },
    { icon: "💪", name: "Physical Exercise", description: "30 minutes of movement and strength" },
    { icon: "💧", name: "Hydration", description: "3 liters of pure, life-giving water" },
    { icon: "✍️", name: "Reflection Journal", description: "Capture insights and track growth" }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Entrepreneur",
      content: "The AnsuryX Challenge completely transformed my life. I went from feeling scattered and unmotivated to having laser focus and boundless energy. The 40-day structure made it achievable, and the results are permanent.",
      rating: 5
    },
    {
      name: "Ahmed K.",
      role: "Software Engineer",
      content: "I've tried many self-improvement programs, but AnsuryX is different. The combination of spiritual, physical, and mental practices created a synergy I never experienced before. I'm a completely different person.",
      rating: 5
    },
    {
      name: "Maria L.",
      role: "Teacher",
      content: "The daily habits seemed simple, but their compound effect is incredible. After 40 days, I had more energy, clarity, and purpose than I'd felt in years. This challenge is life-changing.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30 mb-6">
              <Flame className="w-4 h-4 text-orange-400 mr-2" />
              <span className="text-purple-200 text-sm font-medium">Transform Your Life in 40 Days</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                AnsuryX
              </span>
              <br />
              <span className="text-white">Challenge</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join thousands who have transformed their lives through 5 powerful daily habits. 
              Build unbreakable discipline, unlock your potential, and create the life you've always dreamed of.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link to="/signup">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
              >
                Start Your Transformation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                Sign In
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center justify-center gap-8 text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>10,000+ Lives Transformed</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>4.9/5 Success Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>40 Days to New You</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why AnsuryX Works
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our scientifically-backed approach targets the four pillars of human transformation, 
              creating lasting change that goes beyond surface-level improvements.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      {benefit.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The 5 Habits Section */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The 5 Life-Changing Habits
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Simple daily practices that compound into extraordinary results. 
              Each habit is designed to strengthen a different aspect of your being.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {habits.map((habit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">{habit.icon}</div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {habit.name}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {habit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Real People, Real Results
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what people are saying about their AnsuryX transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800/50 border-slate-700 h-full">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-300 mb-6 italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <p className="text-white font-semibold">{testimonial.name}</p>
                      <p className="text-slate-400 text-sm">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Transformation Starts Today
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Join the thousands who have already transformed their lives. 
              The only question is: are you ready to become the person you're meant to be?
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link to="/signup">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
                >
                  Start Your 40-Day Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Free to Start</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>No Equipment Needed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Proven System</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              AnsuryX Challenge
            </h3>
          </div>
          <p className="text-slate-400 mb-4">
            Transform your life in 40 days through the power of consistent daily habits.
          </p>
          <p className="text-slate-500 text-sm">
            © 2025 AnsuryX Challenge. All rights reserved. Built with ❤️ for human transformation.
          </p>
        </div>
      </footer>
    </div>
  );
}

