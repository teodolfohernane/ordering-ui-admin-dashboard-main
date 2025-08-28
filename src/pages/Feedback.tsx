import React, { useState } from 'react';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, Filter, Search } from 'lucide-react';
import Card from '../components/Card';

interface Feedback {
  id: string;
  customerName: string;
  orderId: string;
  rating: number;
  comment: string;
  category: 'food' | 'service' | 'delivery' | 'app';
  sentiment: 'positive' | 'negative' | 'neutral';
  timestamp: string;
  isResolved: boolean;
}

const dummyFeedback: Feedback[] = [
  {
    id: '1',
    customerName: 'John Smith',
    orderId: 'ORD001',
    rating: 5,
    comment: 'Amazing food! The pizza was perfectly cooked and delivered on time. Highly recommend!',
    category: 'food',
    sentiment: 'positive',
    timestamp: '2 hours ago',
    isResolved: false
  },
  {
    id: '2',
    customerName: 'Sarah Wilson',
    orderId: 'ORD002',
    rating: 3,
    comment: 'Food was good but delivery took longer than expected. Driver was friendly though.',
    category: 'delivery',
    sentiment: 'neutral',
    timestamp: '4 hours ago',
    isResolved: true
  },
  {
    id: '3',
    customerName: 'David Lee',
    orderId: 'ORD003',
    rating: 1,
    comment: 'Very disappointed with the order. Food was cold and missing items. Poor service.',
    category: 'service',
    sentiment: 'negative',
    timestamp: '6 hours ago',
    isResolved: false
  },
  {
    id: '4',
    customerName: 'Emily Chen',
    orderId: 'ORD004',
    rating: 4,
    comment: 'Great experience overall. The app is easy to use and food quality is excellent.',
    category: 'app',
    sentiment: 'positive',
    timestamp: '1 day ago',
    isResolved: true
  },
  {
    id: '5',
    customerName: 'Mike Johnson',
    orderId: 'ORD005',
    rating: 5,
    comment: 'Best delivery service ever! Food arrived hot and fresh. Will definitely order again.',
    category: 'delivery',
    sentiment: 'positive',
    timestamp: '1 day ago',
    isResolved: false
  }
];

const Feedback: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSentiment, setSelectedSentiment] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'negative': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'neutral': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const filteredFeedback = dummyFeedback.filter(feedback => {
    const matchesCategory = selectedCategory === 'all' || feedback.category === selectedCategory;
    const matchesSentiment = selectedSentiment === 'all' || feedback.sentiment === selectedSentiment;
    const matchesRating = selectedRating === 'all' || 
      (selectedRating === '5' && feedback.rating === 5) ||
      (selectedRating === '4' && feedback.rating === 4) ||
      (selectedRating === '3' && feedback.rating === 3) ||
      (selectedRating === '2' && feedback.rating === 2) ||
      (selectedRating === '1' && feedback.rating === 1);
    const matchesSearch = feedback.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         feedback.comment.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSentiment && matchesRating && matchesSearch;
  });

  const averageRating = dummyFeedback.reduce((sum, feedback) => sum + feedback.rating, 0) / dummyFeedback.length;
  const totalFeedback = dummyFeedback.length;
  const positiveFeedback = dummyFeedback.filter(f => f.sentiment === 'positive').length;
  const unresolvedFeedback = dummyFeedback.filter(f => !f.isResolved).length;

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Customer Feedback
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Manage and analyze customer reviews and feedback</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average Rating</p>
              <div className="flex items-center space-x-2">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{averageRating.toFixed(1)}</p>
                <div className="flex">
                  {renderStars(Math.round(averageRating))}
                </div>
              </div>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Feedback</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalFeedback}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Positive Reviews</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{positiveFeedback}</p>
              <p className="text-sm text-green-600">
                {((positiveFeedback / totalFeedback) * 100).toFixed(1)}% of total
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <ThumbsUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Unresolved</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{unresolvedFeedback}</p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-lg">
              <ThumbsDown className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">All Feedback</h2>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search feedback..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="food">Food</option>
              <option value="service">Service</option>
              <option value="delivery">Delivery</option>
              <option value="app">App</option>
            </select>
            <select
              value={selectedSentiment}
              onChange={(e) => setSelectedSentiment(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Sentiments</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>
            <select
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {filteredFeedback.map((feedback) => (
            <div
              key={feedback.id}
              className={`p-4 border rounded-lg transition-colors ${
                feedback.isResolved
                  ? 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        {feedback.customerName}
                      </h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Order #{feedback.orderId}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {renderStars(feedback.rating)}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getSentimentColor(feedback.sentiment)}`}>
                        {feedback.sentiment}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {feedback.comment}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {feedback.timestamp}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                        {feedback.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {!feedback.isResolved && (
                        <button className="text-xs px-2 py-1 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors">
                          Mark Resolved
                        </button>
                      )}
                      <button className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredFeedback.length === 0 && (
            <div className="text-center py-8">
              <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No feedback found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default Feedback;

