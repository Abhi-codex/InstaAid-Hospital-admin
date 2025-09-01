import React, { useState } from 'react';
import { MessageSquare, Phone, Send, Users, Search, Plus, Video } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

interface Message {
  id: string;
  sender: string;
  recipient: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'emergency' | 'task';
  read: boolean;
}

interface ChatRoom {
  id: string;
  name: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  type: 'direct' | 'group' | 'department';
}

const CommunicationCenter: React.FC = () => {
  const { state } = useHospital();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [chatRooms] = useState<ChatRoom[]>([
    {
      id: '1',
      name: 'Emergency Team',
      participants: ['Dr. Rajesh Sharma', 'Nurse Priya', 'Dr. Vikram Singh'],
      type: 'group',
      unreadCount: 3,
      lastMessage: {
        id: '1',
        sender: 'Dr. Vikram Singh',
        recipient: 'Emergency Team',
        content: 'Patient in ICU-101 needs immediate attention',
        timestamp: new Date(Date.now() - 5 * 60000),
        type: 'emergency',
        read: false
      }
    },
    {
      id: '2',
      name: 'ICU Department',
      participants: ['Dr. Anjali Gupta', 'Nurse Kavya', 'Dr. Rajesh Sharma'],
      type: 'department',
      unreadCount: 1,
      lastMessage: {
        id: '2',
        sender: 'Nurse Kavya',
        recipient: 'ICU Department',
        content: 'Bed 205 is ready for new patient',
        timestamp: new Date(Date.now() - 15 * 60000),
        type: 'text',
        read: false
      }
    },
    {
      id: '3',
      name: 'Dr. Anjali Gupta',
      participants: ['Dr. Rajesh Sharma', 'Dr. Anjali Gupta'],
      type: 'direct',
      unreadCount: 0,
      lastMessage: {
        id: '3',
        sender: 'Dr. Anjali Gupta',
        recipient: 'Dr. Rajesh Sharma',
        content: 'Patient discharge papers are ready',
        timestamp: new Date(Date.now() - 30 * 60000),
        type: 'task',
        read: true
      }
    }
  ]);

  const [messages] = useState<Message[]>([
    {
      id: '1',
      sender: 'Dr. Vikram Singh',
      recipient: 'Emergency Team',
      content: 'Patient in ICU-101 needs immediate attention',
      timestamp: new Date(Date.now() - 5 * 60000),
      type: 'emergency',
      read: false
    },
    {
      id: '2',
      sender: 'Dr. Rajesh Sharma',
      recipient: 'Emergency Team',
      content: 'On my way to ICU-101',
      timestamp: new Date(Date.now() - 3 * 60000),
      type: 'text',
      read: true
    },
    {
      id: '3',
      sender: 'Nurse Priya',
      recipient: 'Emergency Team',
      content: 'Preparing emergency medications',
      timestamp: new Date(Date.now() - 2 * 60000),
      type: 'task',
      read: true
    }
  ]);

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      // In a real app, this would send the message to the backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const getMessageTypeColor = (type: string) => {
    switch (type) {
      case 'emergency': return 'bg-red-100 border-red-200 text-red-800';
      case 'task': return 'bg-blue-100 border-blue-200 text-blue-800';
      default: return 'bg-gray-100 border-gray-200 text-gray-800';
    }
  };

  const filteredChats = chatRooms.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Communication Center</h1>
        <div className="flex space-x-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="w-4 h-4" />
            <span>New Chat</span>
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Video className="w-4 h-4" />
            <span>Video Call</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Chat List */}
        <div className="bg-white rounded-xl shadow-sm border">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="overflow-y-auto h-full">
            {filteredChats.map(chat => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat === chat.id ? 'bg-blue-50 border-blue-200' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{chat.name}</h3>
                  {chat.unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
                {chat.lastMessage && (
                  <div>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage.content}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {chat.lastMessage.timestamp.toLocaleTimeString('en-IN', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border flex flex-col">
          {selectedChat ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {chatRooms.find(c => c.id === selectedChat)?.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {chatRooms.find(c => c.id === selectedChat)?.participants.length} participants
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
                      <Users className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === state.currentUser?.name ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === state.currentUser?.name
                          ? 'bg-blue-600 text-white'
                          : `${getMessageTypeColor(message.type)}`
                      }`}
                    >
                      {message.sender !== state.currentUser?.name && (
                        <p className="text-xs font-medium mb-1">{message.sender}</p>
                      )}
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.sender === state.currentUser?.name ? 'text-blue-100' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString('en-IN', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button
                    onClick={handleSendMessage}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Emergency Broadcast</h3>
          <button className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors">
            Send Emergency Alert
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Department Groups</h3>
          <div className="space-y-2">
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              ICU Team (12 members)
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              Emergency Team (8 members)
            </button>
            <button className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              General Ward (15 members)
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Contacts</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Ambulance Control</span>
              <button className="text-blue-600 hover:text-blue-700">
                <Phone className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Blood Bank</span>
              <button className="text-blue-600 hover:text-blue-700">
                <Phone className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pharmacy</span>
              <button className="text-blue-600 hover:text-blue-700">
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunicationCenter;