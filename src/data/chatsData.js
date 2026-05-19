export const initialChats = [
  {
    id: 1,
    name: 'Alex Johnson',
    avatar: '👨‍💼',
    isGroup: false,
    isOnline: true,
    lastMessage: 'That sounds great! Let\'s discuss it tomorrow',
    lastMessageTime: new Date(Date.now() - 5 * 60000), // 5 minutes ago
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'Hey! How are you doing?',
        sender: 'other',
        timestamp: new Date(Date.now() - 120 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'I\'m doing great! Just finished the project deadline',
        sender: 'user',
        timestamp: new Date(Date.now() - 115 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Congratulations! 🎉 That\'s awesome',
        sender: 'other',
        timestamp: new Date(Date.now() - 110 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'Thanks Alex! Want to grab coffee to celebrate?',
        sender: 'user',
        timestamp: new Date(Date.now() - 100 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'That sounds great! Let\'s discuss it tomorrow',
        sender: 'other',
        timestamp: new Date(Date.now() - 5 * 60000),
        seen: true,
        delivered: true
      }
    ]
  },
  {
    id: 2,
    name: 'Sarah Williams',
    avatar: '👩‍🎨',
    isGroup: false,
    isOnline: false,
    lastMessage: 'Looking forward to the meetup!',
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    unreadCount: 2,
    messages: [
      {
        id: 1,
        text: 'Hi! Did you check the design files?',
        sender: 'other',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'Yes! I loved the color palette you chose',
        sender: 'user',
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Thanks! I was going for a modern minimalist vibe',
        sender: 'other',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'It definitely nails that! When can we review together?',
        sender: 'user',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'Looking forward to the meetup!',
        sender: 'other',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        seen: false,
        delivered: true
      }
    ]
  },
  {
    id: 3,
    name: 'John Smith',
    avatar: '👨‍🏫',
    isGroup: false,
    isOnline: true,
    lastMessage: 'The presentation is ready for review',
    lastMessageTime: new Date(Date.now() - 30 * 60000),
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'Good morning! How\'s the presentation coming along?',
        sender: 'other',
        timestamp: new Date(Date.now() - 90 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'Almost done! Just adding the final touches',
        sender: 'user',
        timestamp: new Date(Date.now() - 80 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Perfect! Need any feedback?',
        sender: 'other',
        timestamp: new Date(Date.now() - 60 * 60000),
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'The presentation is ready for review',
        sender: 'other',
        timestamp: new Date(Date.now() - 30 * 60000),
        seen: true,
        delivered: true
      }
    ]
  },
  {
    id: 4,
    name: 'Emma Watson',
    avatar: '👩‍🚀',
    isGroup: false,
    isOnline: false,
    lastMessage: 'See you at the conference next month!',
    lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    unreadCount: 1,
    messages: [
      {
        id: 1,
        text: 'Hey! Are you attending the tech conference?',
        sender: 'other',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'Yes! I\'m really excited about it',
        sender: 'user',
        timestamp: new Date(Date.now() - 1.8 * 24 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Great! Let\'s meet up there and grab lunch',
        sender: 'other',
        timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'Sounds like a plan! Can\'t wait',
        sender: 'user',
        timestamp: new Date(Date.now() - 1.2 * 24 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'See you at the conference next month!',
        sender: 'other',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        seen: false,
        delivered: true
      }
    ]
  },
  {
    id: 5,
    name: 'Team Project',
    avatar: '👥',
    isGroup: true,
    isOnline: true,
    lastMessage: 'John: We\'re on track for the deadline!',
    lastMessageTime: new Date(Date.now() - 15 * 60000),
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'Team sync at 3 PM today',
        sender: 'other',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        senderName: 'Project Manager',
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'I\'ll prepare the status update',
        sender: 'user',
        timestamp: new Date(Date.now() - 7.5 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Can we postpone to 4 PM? I have another meeting',
        sender: 'other',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        senderName: 'Sarah',
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'Sure, let\'s move it to 4 PM then',
        sender: 'user',
        timestamp: new Date(Date.now() - 5.5 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'We\'re on track for the deadline!',
        sender: 'other',
        timestamp: new Date(Date.now() - 15 * 60000),
        senderName: 'John',
        seen: true,
        delivered: true
      }
    ]
  },
  {
    id: 6,
    name: 'College Friends',
    avatar: '👨‍🎓',
    isGroup: true,
    isOnline: true,
    lastMessage: 'Alex: Anyone free for lunch this weekend?',
    lastMessageTime: new Date(Date.now() - 1 * 60000),
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'Hey everyone! 🎉',
        sender: 'other',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        senderName: 'Mike',
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'Hi guys! What\'s up?',
        sender: 'user',
        timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Should we plan a reunion?',
        sender: 'other',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        senderName: 'Lisa',
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'That\'s a great idea! Let\'s do it',
        sender: 'user',
        timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'Anyone free for lunch this weekend?',
        sender: 'other',
        timestamp: new Date(Date.now() - 1 * 60000),
        senderName: 'Alex',
        seen: true,
        delivered: true
      }
    ]
  },
  {
    id: 7,
    name: 'Family Group',
    avatar: '👨‍👩‍👧‍👦',
    isGroup: true,
    isOnline: false,
    lastMessage: 'Mom: Don\'t forget about Sunday dinner!',
    lastMessageTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'How\'s everyone doing?',
        sender: 'other',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        senderName: 'Mom',
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'All good here! Just work stuff',
        sender: 'user',
        timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'Sister is visiting next week',
        sender: 'other',
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
        senderName: 'Dad',
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'That\'s awesome! Can\'t wait to see her',
        sender: 'user',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 5,
        text: 'Don\'t forget about Sunday dinner!',
        sender: 'other',
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        senderName: 'Mom',
        seen: true,
        delivered: true
      }
    ]
  },
  {
    id: 8,
    name: 'Tech Community',
    avatar: '💻',
    isGroup: true,
    isOnline: true,
    lastMessage: 'React 19 just dropped! Check out the new features',
    lastMessageTime: new Date(Date.now() - 40 * 60000),
    unreadCount: 0,
    messages: [
      {
        id: 1,
        text: 'Anyone using the latest React features?',
        sender: 'other',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        senderName: 'Developer',
        seen: true,
        delivered: true
      },
      {
        id: 2,
        text: 'Yes! The hooks are amazing',
        sender: 'user',
        timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
        seen: true,
        delivered: true
      },
      {
        id: 3,
        text: 'I\'m still learning, but loving it so far',
        sender: 'other',
        timestamp: new Date(Date.now() - 50 * 60000),
        senderName: 'Beginner',
        seen: true,
        delivered: true
      },
      {
        id: 4,
        text: 'React 19 just dropped! Check out the new features',
        sender: 'other',
        timestamp: new Date(Date.now() - 40 * 60000),
        senderName: 'Tech Lead',
        seen: true,
        delivered: true
      }
    ]
  }
];
