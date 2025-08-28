import React, { useState } from 'react';
import { MessageSquare, Send, Search, MoreVertical, Phone, Video, User } from 'lucide-react';
import Card from '../components/Card';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  type: 'text' | 'image' | 'file';
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  messages: Message[];
}

const dummyConversations: Conversation[] = [
  {
    id: 'conv1',
    name: 'John Smith',
    avatar: 'JS',
    lastMessage: 'Thanks for the quick delivery!',
    timestamp: '2 min ago',
    unreadCount: 2,
    isOnline: true,
    messages: [
      { id: '1', sender: 'John Smith', content: 'Hi, I have a question about my order', timestamp: '10:30 AM', isRead: true, type: 'text' },
      { id: '2', sender: 'Admin', content: 'Hello! How can I help you today?', timestamp: '10:32 AM', isRead: true, type: 'text' },
      { id: '3', sender: 'John Smith', content: 'Thanks for the quick delivery!', timestamp: '2 min ago', isRead: false, type: 'text' }
    ]
  },
  {
    id: 'conv2',
    name: 'Sarah Wilson',
    avatar: 'SW',
    lastMessage: 'Can you update my delivery address?',
    timestamp: '1 hour ago',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: '1', sender: 'Sarah Wilson', content: 'Can you update my delivery address?', timestamp: '1 hour ago', isRead: true, type: 'text' },
      { id: '2', sender: 'Admin', content: 'Of course! Please provide the new address.', timestamp: '1 hour ago', isRead: true, type: 'text' }
    ]
  },
  {
    id: 'conv3',
    name: 'David Lee',
    avatar: 'DL',
    lastMessage: 'The food was amazing!',
    timestamp: '3 hours ago',
    unreadCount: 1,
    isOnline: true,
    messages: [
      { id: '1', sender: 'David Lee', content: 'The food was amazing!', timestamp: '3 hours ago', isRead: false, type: 'text' }
    ]
  },
  {
    id: 'conv4',
    name: 'Emily Chen',
    avatar: 'EC',
    lastMessage: 'When will my order arrive?',
    timestamp: '5 hours ago',
    unreadCount: 0,
    isOnline: false,
    messages: [
      { id: '1', sender: 'Emily Chen', content: 'When will my order arrive?', timestamp: '5 hours ago', isRead: true, type: 'text' },
      { id: '2', sender: 'Admin', content: 'Your order is scheduled to arrive in 30 minutes.', timestamp: '5 hours ago', isRead: true, type: 'text' }
    ]
  }
];

const Messages: React.FC = () => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(dummyConversations[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const filteredConversations = dummyConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      const message: Message = {
        id: Date.now().toString(),
        sender: 'Admin',
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: false,
        type: 'text'
      };
      
      selectedConversation.messages.push(message);
      setNewMessage('');
    }
  };

  return (
    <div className="p-8 space-y-8 gradient-bg min-h-screen">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          Messages
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">Manage customer communications and support</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <Card className="p-0 overflow-hidden">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="overflow-y-auto h-[500px]">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                  selectedConversation?.id === conversation.id ? 'bg-primary-50 dark:bg-primary-900/20' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                      <span className="text-primary-600 dark:text-primary-400 font-semibold">{conversation.avatar}</span>
                    </div>
                    {conversation.isOnline && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">{conversation.name}</h3>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{conversation.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-medium">{conversation.unreadCount}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          <Card className="p-0 overflow-hidden h-full flex flex-col">
            {selectedConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                          <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">{selectedConversation.avatar}</span>
                        </div>
                        {selectedConversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selectedConversation.name}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {selectedConversation.isOnline ? 'Online' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <Phone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <Video className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'Admin' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === 'Admin'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'Admin' ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Select a conversation</h3>
                  <p className="text-gray-500 dark:text-gray-400">Choose a conversation from the list to start messaging</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Messages;

