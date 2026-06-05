import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Target, Award, Clock, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import { knowledgeGraphs } from '../data/knowledgeGraphs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProgress } = useStore();

  const totalTopics = Object.values(knowledgeGraphs).reduce(
    (sum, graph) => sum + graph.nodes.length,
    0
  );
  const completedTopics = userProgress.completedTopics.size;
  const inProgressTopics = userProgress.inProgressTopics.size;
  const exploredGraphs = userProgress.exploredGraphs.length;

  const stats = [
    {
      icon: <Award className="w-8 h-8" />,
      label: 'Topics Completed',
      value: completedTopics,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      label: 'In Progress',
      value: inProgressTopics,
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      label: 'Technologies Explored',
      value: exploredGraphs,
      color: 'text-primary-400',
      bgColor: 'bg-primary-400/10',
    },
    {
      icon: <Target className="w-8 h-8" />,
      label: 'Overall Progress',
      value: `${Math.round((completedTopics / totalTopics) * 100)}%`,
      color: 'text-accent-purple',
      bgColor: 'bg-accent-purple/10',
    },
  ];

  return (
    <div className="min-h-screen animated-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-dark-900/50 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                icon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => navigate('/')}
              >
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Learning Dashboard
                </h1>
                <p className="text-sm text-gray-400">
                  Track your progress and achievements
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <div className={stat.color}>{stat.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-white">{stat.value}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Recently Explored */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary-400" />
            Recently Explored Technologies
          </h2>
          {userProgress.exploredGraphs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userProgress.exploredGraphs.map((graphId) => {
                const graph = knowledgeGraphs[graphId];
                if (!graph) return null;

                const totalNodes = graph.nodes.length;
                const completedNodes = graph.nodes.filter((n) =>
                  userProgress.completedTopics.has(n.id)
                ).length;
                const progress = Math.round((completedNodes / totalNodes) * 100);

                return (
                  <motion.div
                    key={graphId}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card
                      hover
                      onClick={() => navigate(`/explorer/${graphId}`)}
                      className="cursor-pointer"
                    >
                      <h3 className="text-xl font-bold text-white mb-2">
                        {graph.name}
                      </h3>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {graph.description}
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-primary-400 font-semibold">
                            {progress}%
                          </span>
                        </div>
                        <div className="w-full bg-dark-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary-600 to-accent-purple rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <Card>
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">
                  You haven't explored any technologies yet
                </p>
                <Button onClick={() => navigate('/')}>
                  Start Exploring
                </Button>
              </div>
            </Card>
          )}
        </motion.div>

        {/* Knowledge Heatmap */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            Knowledge Heatmap
          </h2>
          <Card>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(knowledgeGraphs).map(([id, graph]) => {
                const totalNodes = graph.nodes.length;
                const completedNodes = graph.nodes.filter((n) =>
                  userProgress.completedTopics.has(n.id)
                ).length;
                const progress = Math.round((completedNodes / totalNodes) * 100);

                const getHeatColor = (progress: number) => {
                  if (progress === 0) return 'bg-gray-700';
                  if (progress < 25) return 'bg-red-900/50';
                  if (progress < 50) return 'bg-amber-900/50';
                  if (progress < 75) return 'bg-primary-900/50';
                  return 'bg-green-900/50';
                };

                return (
                  <motion.button
                    key={id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(`/explorer/${id}`)}
                    className={`p-4 rounded-lg ${getHeatColor(progress)} border border-white/10 text-left transition-all hover:border-white/30`}
                  >
                    <p className="text-white font-semibold mb-1 capitalize">
                      {graph.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      {progress}% complete
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Suggested Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            Suggested Next Steps
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card hover onClick={() => navigate('/explorer/kubernetes')}>
              <h3 className="text-lg font-semibold text-white mb-2">
                Master Container Orchestration
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Learn Kubernetes and modern cloud-native technologies
              </p>
              <Button variant="outline" size="sm">
                Start Learning
              </Button>
            </Card>
            <Card hover onClick={() => navigate('/explorer/machine-learning')}>
              <h3 className="text-lg font-semibold text-white mb-2">
                Dive into AI & Machine Learning
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                Explore the fundamentals of ML and deep learning
              </p>
              <Button variant="outline" size="sm">
                Start Learning
              </Button>
            </Card>
          </div>
        </motion.div>
      </main>
    </div>
  );
};


