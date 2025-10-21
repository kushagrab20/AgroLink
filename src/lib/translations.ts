
export type Language = 'en' | 'hi';

export type TranslationContent = {
  welcome: {
    title: string;
    description: string;
  };
  aiAssistant: {
    title: string;
    description: string;
  };
  governmentHelp: {
    title: string;
    description: string;
  };
  rentServices: {
    title: string;
    description: string;
  };
  newIdeas: {
    title: string;
    description: string;
  };
  trainingJobs: {
    title: string;
    description: string;
  };
  marketplace: {
    title: string;
    description: string;
  };
  myProfile: {
    title: string;
    description: string;
  };
};

export type Translations = {
  en: TranslationContent;
  hi: TranslationContent;
};

export const translations: Translations = {
  en: {
    welcome: {
      title: "Welcome to your Farmverse",
      description: "Everything you need, sprouting at your fingertips.",
    },
    aiAssistant: {
      title: "AI Farming Assistant",
      description: "Your personal helper for smart farming.",
    },
    governmentHelp: {
      title: "Government Help",
      description: "Get loans & rent tools.",
    },
    rentServices: {
      title: "Rent Tractors & Services",
      description: "Book services for your farm.",
    },
    newIdeas: {
      title: "New Farming Ideas",
      description: "See the latest in farming tech.",
    },
    trainingJobs: {
      title: "Training & Jobs",
      description: "Find work or learn new skills.",
    },
    marketplace: {
      title: "Marketplace",
      description: "Sell your crops directly.",
    },
    myProfile: {
      title: "My Profile",
      description: "See your farm details.",
    },
  },
  hi: {
    welcome: {
      title: "आपके फार्मवर्स में आपका स्वागत है",
      description: "आपकी ज़रूरत की हर चीज़, आपकी उंगलियों पर।",
    },
    aiAssistant: {
      title: "एआई खेती सहायक",
      description: "स्मार्ट खेती के लिए आपका व्यक्तिगत सहायक।",
    },
    governmentHelp: {
      title: "सरकारी मदद",
      description: "ऋण प्राप्त करें और उपकरण किराए पर लें।",
    },
    rentServices: {
      title: "ट्रैक्टर और सेवाएं किराए पर लें",
      description: "अपने खेत के लिए सेवाएं बुक करें।",
    },
    newIdeas: {
      title: "खेती के नए विचार",
      description: "खेती की नवीनतम तकनीक देखें।",
    },
    trainingJobs: {
      title: "प्रशिक्षण और नौकरियां",
      description: "काम खोजें या नए कौशल सीखें।",
    },
    marketplace: {
      title: "बाज़ार",
      description: "अपनी फसलें सीधे बेचें।",
    },
    myProfile: {
      title: "मेरी प्रोफाइल",
      description: "अपने खेत का विवरण देखें।",
    },
  },
};
