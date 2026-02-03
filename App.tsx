
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Role } from './types';
import { QUICK_ACTIONS } from './constants';
import { geminiService } from './services/geminiService';
import { v4 as uuidv4 } from 'uuid';

// Declare MathJax for TypeScript
declare global {
  interface Window {
    MathJax: any;
  }
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<Array<{id: string, file: string, type: string, name: string}>>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial greeting
  useEffect(() => {
    const greeting: ChatMessage = {
      id: 'greeting',
      role: 'assistant',
      text: `Namaste! I'm ChemMentor NEB, your AI Chemistry tutor for the Nepal curriculum. I can help with Class 11 & 12 NEB syllabus, board preparation, and numerical solving. You can also upload a photo of your problem!

Here's a sample of how I can help you:

### **Sample MCQ: Stoichiometry**

**Question:** What is the equivalent weight of Potassium Permanganate (KMnO₄) in an acidic medium? (Let M be the molecular weight)
A) M/2
B) M/3  
C) M/5
D) M/1

**Correct Answer: C) M/5**

**Explanation:** In an acidic medium, the Permanganate ion (MnO₄⁻) is reduced to Manganese (II) ion (Mn²⁺). The half-reaction is:
MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O

• Oxidation state of Mn in KMnO₄ is +7
• Oxidation state of Mn in Mn²⁺ is +2  
• Change in oxidation state (n-factor) = 7 - 2 = 5
• Equivalent Weight = Molecular Weight/n-factor = M/5

---

**ChemMentor Tip:** Always remember to check the "n-factor" (valency factor) in physical chemistry numericals. Most mistakes in CEE happen because students confuse Molarity with Normality!

Feel free to ask me any chemistry questions!`,
      timestamp: new Date()
    };
    setMessages([greeting]);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Re-render MathJax when messages change
  useEffect(() => {
    if (window.MathJax) {
      window.MathJax.typesetPromise();
    }
  }, [messages]);

  // Create animated background particles
  useEffect(() => {
    const createParticles = () => {
      const container = document.querySelector('.bg-particles');
      if (!container) return;
      
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        container.appendChild(particle);
      }
    };

    createParticles();
  }, []);

  // Function to format chemistry content
  const formatChemistryContent = (text: string) => {
    let formatted = text;
    
    // First, handle chemical formulas BEFORE other formatting
    // Convert common chemical formulas to proper notation
    const chemicalFormulas = {
      'H2O': 'H₂O',
      'H2SO4': 'H₂SO₄',
      'HCl': 'HCl',
      'NaCl': 'NaCl',
      'CO2': 'CO₂',
      'NH3': 'NH₃',
      'CH4': 'CH₄',
      'C2H6': 'C₂H₆',
      'C2H4': 'C₂H₄',
      'C2H2': 'C₂H₂',
      'CaCO3': 'CaCO₃',
      'NaOH': 'NaOH',
      'KMnO4': 'KMnO₄',
      'H2O2': 'H₂O₂',
      'SO2': 'SO₂',
      'SO3': 'SO₃',
      'NO2': 'NO₂',
      'N2O': 'N₂O',
      'Fe2O3': 'Fe₂O₃',
      'Al2O3': 'Al₂O₃',
      'MgO': 'MgO',
      'CaO': 'CaO',
      'P2O5': 'P₂O₅',
      'SiO2': 'SiO₂'
    };
    
    // Replace chemical formulas
    Object.entries(chemicalFormulas).forEach(([formula, formatted_formula]) => {
      const regex = new RegExp(`\\b${formula}\\b`, 'g');
      formatted = formatted.replace(regex, `<span class="chemical-formula">${formatted_formula}</span>`);
    });
    
    // Handle mathematical expressions in $ $ format
    formatted = formatted.replace(/\$([^$]+)\$/g, (match, content) => {
      // Convert subscripts and superscripts in math mode
      let mathContent = content;
      mathContent = mathContent.replace(/_(\d+)/g, '₁₂₃₄₅₆₇₈₉₀'.charAt(parseInt('$1')) || '$1');
      mathContent = mathContent.replace(/\^(\d+)/g, '¹²³⁴⁵⁶⁷⁸⁹⁰'.charAt(parseInt('$1')) || '$1');
      return `<span class="math-formula">${mathContent}</span>`;
    });
    
    // Replace markdown-style headers
    formatted = formatted.replace(/### \*\*(.*?)\*\*/g, '<h3>$1</h3>');
    formatted = formatted.replace(/### (.*?)$/gm, '<h3>$1</h3>');
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Format numbered lists (1., 2., 3., etc.) BEFORE other list formatting
    formatted = formatted.replace(/^(\d+)\.\s+(.*?)$/gm, '<li class="numbered-item"><span class="number">$1.</span> <span class="content">$2</span></li>');
    formatted = formatted.replace(/(<li class="numbered-item">.*?<\/li>\s*)+/gs, '<ol class="chemistry-list">$1</ol>');
    
    // Format question sections
    formatted = formatted.replace(/\*\*Question:\*\*(.*?)(?=A\)|B\)|C\)|D\)|\*\*Correct Answer|\*\*Answer)/gs, '<div class="question"><strong>Question:</strong>$1</div>');
    formatted = formatted.replace(/Question:(.*?)(?=A\)|B\)|C\)|D\)|\*\*Correct Answer|\*\*Answer)/gs, '<div class="question"><strong>Question:</strong>$1</div>');
    
    // Format MCQ options (A), B), C), D))
    formatted = formatted.replace(/([A-D])\) (.*?)(?=\n[A-D]\)|\n\*\*|\n$|$)/g, '<li>$1) $2</li>');
    formatted = formatted.replace(/(<li>[A-D]\).*?<\/li>\s*)+/gs, '<div class="mcq-options"><ul>$1</ul></div>');
    
    // Format correct answers
    formatted = formatted.replace(/\*\*Correct Answer:(.*?)\*\*/g, '<div class="answer"><strong class="correct-answer">Correct Answer:$1</strong></div>');
    formatted = formatted.replace(/Correct Answer:(.*?)(?=\n\*\*|\n[A-Z]|$)/g, '<div class="answer"><strong class="correct-answer">Correct Answer:$1</strong></div>');
    
    // Format explanations
    formatted = formatted.replace(/\*\*Explanation:\*\*(.*?)(?=---|### |\*\*ChemMentor|$)/gs, '<div class="explanation"><strong>Explanation:</strong>$1</div>');
    formatted = formatted.replace(/Explanation:(.*?)(?=---|### |\*\*ChemMentor|$)/gs, '<div class="explanation"><strong>Explanation:</strong>$1</div>');
    
    // Format tips
    formatted = formatted.replace(/\*\*ChemMentor Tip.*?\*\*(.*?)(?=---|### |$)/gs, '<div class="tip"><strong>💡 ChemMentor Tip:</strong>$1</div>');
    formatted = formatted.replace(/ChemMentor Tip.*?:(.*?)(?=---|### |$)/gs, '<div class="tip"><strong>💡 ChemMentor Tip:</strong>$1</div>');
    
    // Format separators
    formatted = formatted.replace(/---+/g, '<div class="separator"></div>');
    
    // Format bullet points (but not MCQ options or numbered items)
    formatted = formatted.replace(/^• (.*?)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/^\* ((?![A-D]\)).*)$/gm, '<li>$1</li>');
    
    // Wrap consecutive list items (but not numbered items)
    formatted = formatted.replace(/(<li>(?![A-D]\))(?!class="numbered-item").*?<\/li>\s*)+/gs, '<ul class="chemistry-list">$1</ul>');
    
    // Format chemical arrows
    formatted = formatted.replace(/→/g, '<span class="arrow">→</span>');
    formatted = formatted.replace(/->/g, '<span class="arrow">→</span>');
    formatted = formatted.replace(/⇌/g, '<span class="arrow">⇌</span>');
    formatted = formatted.replace(/<->/g, '<span class="arrow">⇌</span>');
    
    // Format degrees and special symbols
    formatted = formatted.replace(/(\d+)°/g, '$1<span class="degree">°</span>');
    formatted = formatted.replace(/sp3/g, '<span class="hybridization">sp³</span>');
    formatted = formatted.replace(/sp2/g, '<span class="hybridization">sp²</span>');
    formatted = formatted.replace(/\bsp\b/g, '<span class="hybridization">sp</span>');
    
    // Format important chemistry terms (case insensitive)
    const chemTerms = [
      'hybridization', 'hybridized', 'tetrahedral', 'bent', 'V-shaped', 'linear',
      'polar', 'nonpolar', 'covalent', 'ionic', 'amphoteric', 'lone pair',
      'bond angle', 'molecular geometry', 'electron geometry', 'VSEPR',
      'electronegativity', 'dipole moment', 'hydrogen bonding', 'van der Waals',
      'oxidation', 'reduction', 'catalyst', 'equilibrium', 'pH', 'buffer'
    ];
    
    chemTerms.forEach(term => {
      const regex = new RegExp(`\\b(${term})\\b`, 'gi');
      formatted = formatted.replace(regex, '<span class="chemistry-term">$1</span>');
    });
    
    // Add reference section if not present
    if (!formatted.includes('References') && !formatted.includes('Further Reading')) {
      formatted += `
        <div class="references-section">
          <h4><i class="fas fa-book"></i> References & Further Reading</h4>
          <ul class="reference-list">
            <li><a href="https://www.khanacademy.org/science/chemistry" target="_blank" rel="noopener">Khan Academy Chemistry</a></li>
            <li><a href="https://www.chemguide.co.uk/" target="_blank" rel="noopener">ChemGuide - Chemistry Tutorials</a></li>
            <li><a href="https://www.rsc.org/learn-chemistry" target="_blank" rel="noopener">Royal Society of Chemistry</a></li>
            <li><a href="https://chem.libretexts.org/" target="_blank" rel="noopener">Chemistry LibreTexts</a></li>
          </ul>
          <p class="reference-note">
            <i class="fas fa-info-circle"></i>
            Always cross-reference with your NEB textbooks and consult your chemistry teacher for exam-specific guidance.
          </p>
        </div>
      `;
    }
    
    // Clean up extra asterisks and formatting
    formatted = formatted.replace(/\*+/g, '');
    
    // Fix any double-wrapped elements
    formatted = formatted.replace(/<ul>\s*<ul>/g, '<ul>');
    formatted = formatted.replace(/<\/ul>\s*<\/ul>/g, '</ul>');
    formatted = formatted.replace(/<ol>\s*<ol>/g, '<ol>');
    formatted = formatted.replace(/<\/ol>\s*<\/ol>/g, '</ol>');
    
    return formatted;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length === 0) return;
    
    // Check if adding these files would exceed the limit
    if (selectedFiles.length + files.length > 10) {
      alert('You can upload a maximum of 10 files at once');
      return;
    }
    
    const newFiles: Array<{id: string, file: string, type: string, name: string}> = [];
    
    files.forEach(file => {
      // Check file size (200MB limit)
      if (file.size > 200 * 1024 * 1024) {
        alert(`File "${file.name}" is too large. Maximum size is 200MB`);
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
        alert(`File "${file.name}" is not supported. Please select images (PNG, JPG, JPEG, WEBP) or PDF files`);
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const fileData = {
          id: uuidv4(),
          file: reader.result as string,
          type: file.type,
          name: file.name
        };
        
        setSelectedFiles(prev => {
          // Check if we already have this file (by name and size)
          const exists = prev.some(f => f.name === file.name);
          if (exists) {
            alert(`File "${file.name}" is already selected`);
            return prev;
          }
          return [...prev, fileData];
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (fileId: string) => {
    setSelectedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const removeAllFiles = () => {
    setSelectedFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const solveIndividualFile = async (fileData: {id: string, file: string, type: string, name: string}) => {
    const prompt = `Please analyze and solve this chemistry problem from the uploaded file: ${fileData.name}`;
    
    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      text: prompt,
      timestamp: new Date(),
      image: fileData.file
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Build history for Gemini
    const history = messages.slice(1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    try {
      const assistantId = uuidv4();
      const stream = await geminiService.sendMessageStream(prompt, history, fileData.file);
      
      let fullText = '';
      setMessages(prev => [...prev, {
        id: assistantId,
        role: 'assistant',
        text: '',
        timestamp: new Date()
      }]);

      for await (const chunk of stream) {
        fullText += chunk.text || '';
        setMessages(prev => prev.map(m => 
          m.id === assistantId ? { ...m, text: fullText } : m
        ));
      }
    } catch (error) {
      console.error("Error solving file:", error);
      setMessages(prev => [...prev, {
        id: uuidv4(),
        role: 'assistant',
        text: `I'm sorry, I encountered an error while analyzing "${fileData.name}". Please try again later.`,
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const solveAllFiles = async () => {
    if (selectedFiles.length === 0) return;
    
    const prompt = `Please analyze and solve all ${selectedFiles.length} chemistry problems from the uploaded files. Provide detailed solutions for each problem.`;
    
    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      text: prompt,
      timestamp: new Date(),
      image: selectedFiles[0].file // Show first file as representative
    };

    setMessages(prev => [...prev, userMessage]);
    setSelectedFiles([]); // Clear files after sending
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsLoading(true);

    // Build history for Gemini
    const history = messages.slice(1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    try {
      const assistantId = uuidv4();
      // For now, we'll send the first file. In a real implementation, 
      // you'd need to modify the Gemini service to handle multiple files
      const stream = await geminiService.sendMessageStream(prompt, history, selectedFiles[0].file);
      
      let fullText = '';
      setMessages(prev => [...prev, {
        id: assistantId,
        role: 'assistant',
        text: '',
        timestamp: new Date()
      }]);

      for await (const chunk of stream) {
        fullText += chunk.text || '';
        setMessages(prev => prev.map(m => 
          m.id === assistantId ? { ...m, text: fullText } : m
        ));
      }
    } catch (error) {
      console.error("Error solving files:", error);
      setMessages(prev => [...prev, {
        id: uuidv4(),
        role: 'assistant',
        text: "I'm sorry, I encountered an error while analyzing the files. Please try again later.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() && selectedFiles.length === 0) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
      image: selectedFiles.length > 0 ? selectedFiles[0].file : undefined
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    const currentFiles = [...selectedFiles];
    setSelectedFiles([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setIsLoading(true);

    // Build history for Gemini
    const history = messages.slice(1).map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    try {
      const assistantId = uuidv4();
      const stream = await geminiService.sendMessageStream(
        textToSend, 
        history, 
        currentFiles.length > 0 ? currentFiles[0].file : undefined
      );
      
      let fullText = '';
      setMessages(prev => [...prev, {
        id: assistantId,
        role: 'assistant',
        text: '',
        timestamp: new Date()
      }]);

      for await (const chunk of stream) {
        fullText += chunk.text || '';
        setMessages(prev => prev.map(m => 
          m.id === assistantId ? { ...m, text: fullText } : m
        ));
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, {
        id: uuidv4(),
        role: 'assistant',
        text: "I'm sorry, I encountered an error. Please try again later.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen h-screen overflow-hidden relative flex bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background particles */}
      <div className="bg-particles fixed inset-0 z-0"></div>
      
      {/* Mobile Hamburger Menu / Desktop Sidebar for Quick Actions */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 glass transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Enhanced Sidebar Header with Full Branding */}
          <div className="p-6 border-b border-slate-600 bg-slate-800/50">
            {/* Main Brand Section */}
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg pulse-glow">
                  <i className="fas fa-atom"></i>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full animate-ping"></div>
              </div>
              <div className="flex-1">
                <h1 className="font-bold text-2xl leading-tight animated-gradient-text">
                  ChemMentor NEB
                </h1>
                <p className="text-green-400 text-sm font-semibold flex items-center gap-2">
                  <i className="fas fa-graduation-cap"></i>
                  Nepal Board Expert
                </p>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden w-8 h-8 rounded-lg glass-light flex items-center justify-center hover:bg-red-500/20 smooth-transition"
                aria-label="Close menu"
              >
                <i className="fas fa-times text-slate-400"></i>
              </button>
            </div>
            
            {/* NEB Nepal Badge */}
            <div className="glass-light rounded-xl p-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <i className="fas fa-flag text-green-400"></i>
                  <span className="text-sm font-bold text-green-400 uppercase tracking-wider">NEB NEPAL</span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-300">Class 11 & 12</p>
                  <p className="text-xs text-slate-400">CEE Preparation</p>
                </div>
              </div>
            </div>
            
            {/* Quick Actions Header */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-white">
                <i className="fas fa-bolt"></i>
              </div>
              <div>
                <h2 className="text-lg font-semibold gradient-text">Quick Actions</h2>
                <p className="text-xs text-slate-400">Choose a chemistry topic</p>
              </div>
            </div>
          </div>
          
          {/* Quick Actions Grid */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 gap-4">
              {QUICK_ACTIONS.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    handleSend(action.prompt);
                    setSidebarOpen(false); // Close sidebar on mobile after selection
                  }}
                  className="group glass-light rounded-xl p-4 hover:bg-gradient-to-r hover:from-green-500/20 hover:to-emerald-500/20 smooth-transition btn-hover relative overflow-hidden interactive-button text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white text-lg flex-shrink-0">
                      {action.label.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm mb-1">
                        {action.label}
                      </div>
                      <div className="text-xs text-slate-400 line-clamp-2">
                        {action.prompt.substring(0, 60)}...
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fas fa-arrow-right text-green-400"></i>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Sidebar Footer */}
          <div className="p-6 border-t border-slate-600 bg-slate-800/50">
            <div className="text-center">
              <div className="text-xs text-slate-400 mb-2 flex items-center justify-center gap-1">
                <i className="fas fa-lightbulb text-yellow-400"></i>
                Quick Chemistry Help
              </div>
              <p className="text-xs text-slate-500">
                Select any topic above to get instant help with your NEB chemistry studies
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      
      {/* Main Content Area - NO SCROLLING */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden lg:ml-0">
        {/* Scrollable Content Area - ONLY CHAT MESSAGES */}
        <div className="flex-1 overflow-y-auto pt-6 pb-40 px-6">
          {/* Enhanced Chat Messages - ONLY THIS SECTION SCROLLS */}
          <div className="space-y-6 message-container">
            {messages.map((msg, index) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-4 message-enter chat-message`}>
                <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
                    : 'bg-gradient-to-br from-green-500 to-emerald-600'
                }`}>
                  <i className={`fas ${msg.role === 'user' ? 'fa-user' : 'fa-robot'} text-white`}></i>
                </div>
                
                <div className={`max-w-[80%] md:max-w-[70%] space-y-2 ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div className={`glass rounded-2xl px-6 py-4 shadow-lg message-bubble ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20' 
                      : 'bg-gradient-to-br from-slate-700/50 to-slate-600/50'
                  }`}>
                    {msg.image && (
                      <div className="mb-4">
                        {msg.image.startsWith('data:application/pdf') ? (
                          <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white">
                              <i className="fas fa-file-pdf text-lg"></i>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-red-400">PDF Document</p>
                              <p className="text-xs text-slate-400">Chemistry Problem</p>
                            </div>
                          </div>
                        ) : (
                          <img src={msg.image} alt="Problem" className="max-w-full rounded-xl border border-slate-600 shadow-md" />
                        )}
                      </div>
                    )}
                    <div className="chemistry-content text-sm leading-relaxed tex2jax_process">
                      {msg.role === 'assistant' ? (
                        <div dangerouslySetInnerHTML={{ __html: formatChemistryContent(msg.text) }} />
                      ) : (
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 px-2 flex items-center gap-1">
                    <i className="fas fa-clock"></i>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex items-start gap-4 message-enter">
                <div className="w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
                  <i className="fas fa-robot text-white"></i>
                </div>
                <div className="glass rounded-2xl px-6 py-4 flex items-center gap-3">
                  <div className="typing-dots">
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                    <div className="typing-dot"></div>
                  </div>
                  <span className="text-sm text-slate-300">ChemMentor is thinking...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Fixed Input Section */}
        <div className="fixed bottom-0 right-0 left-0 lg:left-80 z-30 glass rounded-t-3xl mx-4 mb-4 p-6 input-area">
          <div className="relative">
            {/* Multiple Files Preview Section */}
            {selectedFiles.length > 0 && (
              <div className="mb-4 p-4 glass-light rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-green-400 flex items-center gap-2">
                    <i className="fas fa-files"></i>
                    {selectedFiles.length} file{selectedFiles.length > 1 ? 's' : ''} selected (Max: 10)
                  </span>
                  <button 
                    onClick={removeAllFiles}
                    className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center smooth-transition text-xs"
                    title="Remove all files"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
                
                {/* Files Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                  {selectedFiles.map((fileData) => (
                    <div key={fileData.id} className="relative glass rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        {fileData.type === 'application/pdf' ? (
                          <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                            <i className="fas fa-file-pdf"></i>
                          </div>
                        ) : (
                          <img 
                            src={fileData.file} 
                            alt={fileData.name} 
                            className="w-12 h-12 object-cover rounded-lg flex-shrink-0" 
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-200 truncate">
                            {fileData.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {fileData.type === 'application/pdf' ? 'PDF Document' : 'Image File'}
                          </p>
                        </div>
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => solveIndividualFile(fileData)}
                            disabled={isLoading}
                            className="w-8 h-8 bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center justify-center smooth-transition text-xs disabled:opacity-50"
                            title="Solve this file individually"
                          >
                            <i className="fas fa-play"></i>
                          </button>
                          <button
                            onClick={() => removeFile(fileData.id)}
                            className="w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center smooth-transition text-xs"
                            title="Remove this file"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Bulk Actions */}
                {selectedFiles.length > 1 && (
                  <div className="mt-3 pt-3 border-t border-slate-600">
                    <button
                      onClick={solveAllFiles}
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl py-2 px-4 font-medium smooth-transition disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <i className="fas fa-calculator"></i>
                      Solve All {selectedFiles.length} Problems
                    </button>
                  </div>
                )}
              </div>
            )}
            
            <div className="flex items-end gap-3">
              {/* Mobile Menu Button - Only visible when no header */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-105 smooth-transition flex-shrink-0"
                aria-label="Open Menu"
              >
                <i className="fas fa-bars"></i>
              </button>
              
              {/* Attachment Button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white hover:from-purple-600 hover:to-pink-700 smooth-transition shadow-lg interactive-button flex-shrink-0"
                title="Attach file (Images, PDF)"
              >
                <i className="fas fa-paperclip"></i>
              </button>
              
              {/* Hidden File Input - Multiple files */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*,.pdf"
                multiple
              />
              
              {/* Text Input */}
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask me anything about chemistry..."
                  className="w-full glass-light rounded-2xl px-6 py-4 pr-14 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent smooth-transition resize-none min-h-[60px] placeholder-slate-400"
                  rows={1}
                />
                
                {/* Send Button */}
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading || (!input.trim() && selectedFiles.length === 0)}
                  className="absolute right-3 bottom-3 w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white hover:from-green-600 hover:to-emerald-700 smooth-transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg interactive-button"
                >
                  <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
                </button>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center mt-4 text-xs text-slate-400 gap-2">
              <p className="flex items-center gap-1">
                <i className="fas fa-info-circle"></i>
                ChemMentor can make mistakes. Verify important facts.
              </p>
              <div className="flex items-center gap-4">
                <p className="flex items-center gap-1">
                  <i className="fas fa-paperclip"></i>
                  PNG, JPG, PDF, JPEG, WEBP • Max 200MB
                </p>
                <p className="flex items-center gap-1">
                  <i className="fas fa-keyboard"></i>
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
