import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Circle, TrendingUp } from 'lucide-react';
import { knowledgeGraphs } from '../data/knowledgeGraphs';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const RoadmapPage: React.FC = () => {
  const { techId } = useParams<{ techId: string }>();
  const navigate = useNavigate();
  const { userProgress, markTopicCompleted, markTopicInProgress } = useStore();

  const graph = techId ? knowledgeGraphs[techId] : null;

  if (!graph) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Roadmap Not Found
          </h1>
          <Button onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  // Group nodes by difficulty
  const roadmapSteps = {
    beginner: graph.nodes.filter((n) => n.difficulty === 'beginner'),
    intermediate: graph.nodes.filter((n) => n.difficulty === 'intermediate'),
    advanced: graph.nodes.filter((n) => n.difficulty === 'advanced'),
    expert: graph.nodes.filter((n) => n.difficulty === 'expert'),
  };

  const totalNodes = graph.nodes.length;
  const completedNodes = graph.nodes.filter((n) =>
    userProgress.completedTopics.has(n.id)
  ).length;
  const completionPercentage = Math.round((completedNodes / totalNodes) * 100);

  return (
    <div className="min-h-screen animated-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-dark-900/50 backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                icon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => navigate(`/explorer/${techId}`)}
              >
                Back to Explorer
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {graph.name} Learning Roadmap
                </h1>
                <p className="text-sm text-gray-400">
                  Step-by-step path to mastery
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card glow className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">
                  Your Progress
                </h2>
                <p className="text-gray-400">
                  {completedNodes} of {totalNodes} topics completed
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold gradient-text">
                  {completionPercentage}%
                </div>
                <p className="text-sm text-gray-400">Complete</p>
              </div>
            </div>
            <div className="w-full bg-dark-700 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPercentage}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full bg-gradient-to-r from-primary-600 to-accent-purple rounded-full"
              />
            </div>
          </Card>
        </motion.div>

        {/* Roadmap Steps */}
        <div className="space-y-12">
          {/* Beginner */}
          {roadmapSteps.beginner.length > 0 && (
            <RoadmapSection
              title="Beginner"
              subtitle="Foundation concepts to get started"
              color="green"
              nodes={roadmapSteps.beginner}
              userProgress={userProgress}
              markTopicCompleted={markTopicCompleted}
              markTopicInProgress={markTopicInProgress}
            />
          )}

          {/* Intermediate */}
          {roadmapSteps.intermediate.length > 0 && (
            <RoadmapSection
              title="Intermediate"
              subtitle="Build practical skills and understanding"
              color="amber"
              nodes={roadmapSteps.intermediate}
              userProgress={userProgress}
              markTopicCompleted={markTopicCompleted}
              markTopicInProgress={markTopicInProgress}
            />
          )}

          {/* Advanced */}
          {roadmapSteps.advanced.length > 0 && (
            <RoadmapSection
              title="Advanced"
              subtitle="Master complex concepts and patterns"
              color="red"
              nodes={roadmapSteps.advanced}
              userProgress={userProgress}
              markTopicCompleted={markTopicCompleted}
              markTopicInProgress={markTopicInProgress}
            />
          )}

          {/* Expert */}
          {roadmapSteps.expert.length > 0 && (
            <RoadmapSection
              title="Expert"
              subtitle="Cutting-edge topics and architectures"
              color="violet"
              nodes={roadmapSteps.expert}
              userProgress={userProgress}
              markTopicCompleted={markTopicCompleted}
              markTopicInProgress={markTopicInProgress}
            />
          )}
        </div>
      </main>
    </div>
  );
};

interface RoadmapSectionProps {
  title: string;
  subtitle: string;
  color: 'green' | 'amber' | 'red' | 'violet';
  nodes: any[];
  userProgress: any;
  markTopicCompleted: (id: string) => void;
  markTopicInProgress: (id: string) => void;
}

const RoadmapSection: React.FC<RoadmapSectionProps> = ({
  title,
  subtitle,
  color,
  nodes,
  userProgress,
  markTopicCompleted,
  markTopicInProgress,
}) => {
  const colorClasses = {
    green: 'text-green-400 border-green-400',
    amber: 'text-amber-400 border-amber-400',
    red: 'text-red-400 border-red-400',
    violet: 'text-violet-400 border-violet-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-12 h-12 rounded-full border-2 ${colorClasses[color]} flex items-center justify-center`}>
          <TrendingUp className="w-6 h-6" />
        </div>
        <div>
          <h3 className={`text-2xl font-bold ${colorClasses[color]}`}>
            {title}
          </h3>
          <p className="text-gray-400">{subtitle}</p>
        </div>
      </div>

      <div className="space-y-4 pl-6 border-l-2 border-white/10">
        {nodes.map((node, index) => {
          const isCompleted = userProgress.completedTopics.has(node.id);
          const isInProgress = userProgress.inProgressTopics.has(node.id);

          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card hover className="relative">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    ) : isInProgress ? (
                      <Circle className="w-6 h-6 text-amber-400 fill-amber-400/20" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-2">
                      {node.label}
                    </h4>
                    <p className="text-gray-400 text-sm mb-4">
                      {node.description}
                    </p>
                    <div className="flex gap-2">
                      {!isCompleted && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markTopicInProgress(node.id)}
                        >
                          {isInProgress ? 'In Progress' : 'Start'}
                        </Button>
                      )}
                      <Button
                        variant={isCompleted ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => markTopicCompleted(node.id)}
                      >
                        {isCompleted ? 'Completed' : 'Mark Complete'}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};


