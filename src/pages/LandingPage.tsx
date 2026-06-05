import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Network, TrendingUp, Zap, Brain, Compass } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Network className="w-8 h-8" />,
      title: 'Interactive Knowledge Graphs',
      description: 'Visualize technology relationships in beautiful, interactive graphs',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI-Powered Insights',
      description: 'Get intelligent recommendations for your learning journey',
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'Personalized Roadmaps',
      description: 'Generate custom learning paths based on your goals',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Track Progress',
      description: 'Monitor your learning journey with detailed analytics',
    },
  ];

  const popularTechnologies = [
    'Kubernetes',
    'React',
    'AWS',
    'Machine Learning',
    'Spring Boot',
    'OpenShift',
  ];

  return (
    <div className="min-h-screen animated-bg">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-16 h-16 text-primary-400" />
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="gradient-text">Neural Knowledge</span>
              <br />
              <span className="text-white">Atlas</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
              Navigate the software engineering universe through AI-powered knowledge graphs
            </p>

            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              The Google Maps of Technology Knowledge - Explore how technologies, concepts, and tools are connected
            </p>

            {/* Search Bar */}
            <div className="mb-8">
              <SearchBar />
            </div>

            {/* Popular Technologies */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <span className="text-gray-400 text-sm">Popular:</span>
              {popularTechnologies.map((tech) => (
                <motion.button
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/explorer/${tech.toLowerCase().replace(' ', '-')}`)}
                  className="px-4 py-2 glass rounded-full text-sm text-primary-400 hover:bg-white/10 transition-colors"
                >
                  {tech}
                </motion.button>
              ))}
            </div>

            <Button
              size="lg"
              icon={<Zap className="w-5 h-5" />}
              onClick={() => navigate('/explorer/kubernetes')}
            >
              Explore Knowledge Atlas
            </Button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Powerful Features</span>
            </h2>
            <p className="text-xl text-gray-400">
              Everything you need to master technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover glow className="h-full">
                  <div className="text-primary-400 mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Card glow className="text-center p-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Start Your Journey</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of developers exploring the technology universe
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  icon={<Sparkles className="w-5 h-5" />}
                  onClick={() => navigate('/explorer/kubernetes')}
                >
                  Explore Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/dashboard')}
                >
                  View Dashboard
                </Button>
              </div>
            </motion.div>
          </Card>
        </div>
      </section>
    </div>
  );
};

