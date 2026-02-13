import React, { useState, useEffect } from 'react';
import { Heart, Calendar, Sparkles, Book, Music, CheckSquare, MessageCircle, Image, Star, Gift } from 'lucide-react';

export default function TheVanna() {
  const [activeTab, setActiveTab] = useState('home');
  const [loveNotes, setLoveNotes] = useState([]);
  const [memories, setMemories] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [journalEntries, setJournalEntries] = useState([]);
  const [moodLog, setMoodLog] = useState([]);
  
  // Load data from storage
  useEffect(() => {
    const loadData = async () => {
      try {
        const notesData = await window.storage.get('love-notes');
        const memoriesData = await window.storage.get('memories');
        const tasksData = await window.storage.get('tasks');
        const journalData = await window.storage.get('journal');
        const moodData = await window.storage.get('mood-log');
        
        if (notesData) setLoveNotes(JSON.parse(notesData.value));
        if (memoriesData) setMemories(JSON.parse(memoriesData.value));
        if (tasksData) setTasks(JSON.parse(tasksData.value));
        if (journalData) setJournalEntries(JSON.parse(journalData.value));
        if (moodData) setMoodLog(JSON.parse(moodData.value));
      } catch (error) {
        console.log('First time loading - starting fresh');
      }
    };
    loadData();
  }, []);

  // Save functions
  const saveNotes = async (notes) => {
    setLoveNotes(notes);
    await window.storage.set('love-notes', JSON.stringify(notes));
  };

  const saveMemories = async (mems) => {
    setMemories(mems);
    await window.storage.set('memories', JSON.stringify(mems));
  };

  const saveTasks = async (t) => {
    setTasks(t);
    await window.storage.set('tasks', JSON.stringify(t));
  };

  const saveJournal = async (j) => {
    setJournalEntries(j);
    await window.storage.set('journal', JSON.stringify(j));
  };

  const saveMood = async (m) => {
    setMoodLog(m);
    await window.storage.set('mood-log', JSON.stringify(m));
  };

  // Calculate days together
  const calculateDays = () => {
    const startDate = new Date('2024-01-01'); // Change this to your actual anniversary!
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const HomeTab = () => (
    <div className="p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-pink-600 mb-2">The Vanna</h1>
        <p className="text-gray-600">Your personal happiness hub 💕</p>
      </div>

      <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <Heart className="text-pink-500" size={32} fill="currentColor" />
          <Star className="text-yellow-500" size={28} fill="currentColor" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Days Together</h2>
        <p className="text-5xl font-bold text-pink-600">{calculateDays()}</p>
        <p className="text-gray-600 mt-2">days of amazing memories</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div 
          onClick={() => setActiveTab('romance')}
          className="bg-red-50 rounded-2xl p-5 cursor-pointer hover:bg-red-100 transition-colors"
        >
          <Heart className="text-red-500 mb-3" size={28} fill="currentColor" />
          <h3 className="font-semibold text-gray-800">Romance</h3>
          <p className="text-sm text-gray-600">{loveNotes.length} love notes</p>
        </div>

        <div 
          onClick={() => setActiveTab('memories')}
          className="bg-blue-50 rounded-2xl p-5 cursor-pointer hover:bg-blue-100 transition-colors"
        >
          <Image className="text-blue-500 mb-3" size={28} />
          <h3 className="font-semibold text-gray-800">Memories</h3>
          <p className="text-sm text-gray-600">{memories.length} saved</p>
        </div>

        <div 
          onClick={() => setActiveTab('tasks')}
          className="bg-green-50 rounded-2xl p-5 cursor-pointer hover:bg-green-100 transition-colors"
        >
          <CheckSquare className="text-green-500 mb-3" size={28} />
          <h3 className="font-semibold text-gray-800">Tasks</h3>
          <p className="text-sm text-gray-600">{tasks.filter(t => !t.done).length} pending</p>
        </div>

        <div 
          onClick={() => setActiveTab('journal')}
          className="bg-purple-50 rounded-2xl p-5 cursor-pointer hover:bg-purple-100 transition-colors"
        >
          <Book className="text-purple-500 mb-3" size={28} />
          <h3 className="font-semibold text-gray-800">Journal</h3>
          <p className="text-sm text-gray-600">{journalEntries.length} entries</p>
        </div>
      </div>
    </div>
  );

  const RomanceTab = () => {
    const [newNote, setNewNote] = useState('');

    const addNote = () => {
      if (newNote.trim()) {
        saveNotes([...loveNotes, { id: Date.now(), text: newNote, date: new Date().toLocaleDateString() }]);
        setNewNote('');
      }
    };

    const deleteNote = (id) => {
      saveNotes(loveNotes.filter(n => n.id !== id));
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="text-pink-500" size={32} fill="currentColor" />
          <h2 className="text-2xl font-bold text-gray-800">Love Notes</h2>
        </div>

        <div className="space-y-3">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Write a sweet message..."
            className="w-full p-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none resize-none"
            rows="3"
          />
          <button
            onClick={addNote}
            className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold py-3 rounded-2xl hover:from-pink-600 hover:to-red-600 transition-all"
          >
            Send Love 💕
          </button>
        </div>

        <div className="space-y-3 mt-6">
          {loveNotes.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Heart size={48} className="mx-auto mb-3 opacity-30" />
              <p>No love notes yet. Start writing! 💌</p>
            </div>
          ) : (
            loveNotes.slice().reverse().map(note => (
              <div key={note.id} className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-5 shadow-sm">
                <p className="text-gray-800 mb-2">{note.text}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">{note.date}</span>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const MemoriesTab = () => {
    const [newMemory, setNewMemory] = useState({ title: '', description: '', date: '' });

    const addMemory = () => {
      if (newMemory.title.trim()) {
        saveMemories([...memories, { ...newMemory, id: Date.now() }]);
        setNewMemory({ title: '', description: '', date: '' });
      }
    };

    const deleteMemory = (id) => {
      saveMemories(memories.filter(m => m.id !== id));
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <Image className="text-blue-500" size={32} />
          <h2 className="text-2xl font-bold text-gray-800">Our Memories</h2>
        </div>

        <div className="bg-blue-50 rounded-2xl p-5 space-y-3">
          <input
            value={newMemory.title}
            onChange={(e) => setNewMemory({...newMemory, title: e.target.value})}
            placeholder="Memory title..."
            className="w-full p-3 rounded-xl border-2 border-blue-200 focus:border-blue-400 focus:outline-none"
          />
          <textarea
            value={newMemory.description}
            onChange={(e) => setNewMemory({...newMemory, description: e.target.value})}
            placeholder="Describe this special moment..."
            className="w-full p-3 rounded-xl border-2 border-blue-200 focus:border-blue-400 focus:outline-none resize-none"
            rows="3"
          />
          <input
            type="date"
            value={newMemory.date}
            onChange={(e) => setNewMemory({...newMemory, date: e.target.value})}
            className="w-full p-3 rounded-xl border-2 border-blue-200 focus:border-blue-400 focus:outline-none"
          />
          <button
            onClick={addMemory}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-3 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all"
          >
            Save Memory ✨
          </button>
        </div>

        <div className="space-y-4 mt-6">
          {memories.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Sparkles size={48} className="mx-auto mb-3 opacity-30" />
              <p>Start capturing your favorite moments! 📸</p>
            </div>
          ) : (
            memories.slice().reverse().map(memory => (
              <div key={memory.id} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-5 shadow-md">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-lg text-gray-800">{memory.title}</h3>
                  <button
                    onClick={() => deleteMemory(memory.id)}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
                {memory.description && <p className="text-gray-700 mb-2">{memory.description}</p>}
                {memory.date && <p className="text-sm text-blue-600">📅 {new Date(memory.date).toLocaleDateString()}</p>}
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  const TasksTab = () => {
    const [newTask, setNewTask] = useState('');

    const addTask = () => {
      if (newTask.trim()) {
        saveTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
        setNewTask('');
      }
    };

    const toggleTask = (id) => {
      saveTasks(tasks.map(t => t.id === id ? {...t, done: !t.done} : t));
    };

    const deleteTask = (id) => {
      saveTasks(tasks.filter(t => t.id !== id));
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <CheckSquare className="text-green-500" size={32} />
          <h2 className="text-2xl font-bold text-gray-800">My Tasks</h2>
        </div>

        <div className="flex gap-2">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add a new task..."
            className="flex-1 p-4 rounded-2xl border-2 border-green-200 focus:border-green-400 focus:outline-none"
          />
          <button
            onClick={addTask}
            className="bg-gradient-to-r from-green-500 to-teal-500 text-white font-semibold px-6 rounded-2xl hover:from-green-600 hover:to-teal-600 transition-all"
          >
            Add
          </button>
        </div>

        <div className="space-y-3 mt-6">
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <CheckSquare size={48} className="mx-auto mb-3 opacity-30" />
              <p>No tasks yet. Add one to get started! ✅</p>
            </div>
          ) : (
            <>
              {tasks.filter(t => !t.done).map(task => (
                <div key={task.id} className="bg-green-50 rounded-2xl p-4 flex items-center gap-3 shadow-sm">
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                    className="w-6 h-6 rounded-lg cursor-pointer"
                  />
                  <span className="flex-1 text-gray-800">{task.text}</span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
              
              {tasks.filter(t => t.done).length > 0 && (
                <>
                  <h3 className="text-sm font-semibold text-gray-500 mt-6 mb-3">Completed ✨</h3>
                  {tasks.filter(t => t.done).map(task => (
                    <div key={task.id} className="bg-gray-100 rounded-2xl p-4 flex items-center gap-3 opacity-60">
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(task.id)}
                        className="w-6 h-6 rounded-lg cursor-pointer"
                      />
                      <span className="flex-1 text-gray-600 line-through">{task.text}</span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="text-red-400 hover:text-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </>
              )}
            </>
          )}
        </div>
      </div>
    );
  };

  const JournalTab = () => {
    const [newEntry, setNewEntry] = useState('');
    const [currentMood, setCurrentMood] = useState('');
    const moods = ['😊 Happy', '😌 Calm', '😴 Tired', '🥰 Loved', '💪 Energetic', '😔 Sad', '😰 Anxious'];

    const addEntry = () => {
      if (newEntry.trim()) {
        saveJournal([...journalEntries, { 
          id: Date.now(), 
          text: newEntry, 
          mood: currentMood,
          date: new Date().toLocaleDateString() 
        }]);
        setNewEntry('');
        setCurrentMood('');
      }
    };

    const deleteEntry = (id) => {
      saveJournal(journalEntries.filter(e => e.id !== id));
    };

    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <Book className="text-purple-500" size={32} />
          <h2 className="text-2xl font-bold text-gray-800">My Journal</h2>
        </div>

        <div className="bg-purple-50 rounded-2xl p-5 space-y-4">
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">How are you feeling?</p>
            <div className="flex flex-wrap gap-2">
              {moods.map(mood => (
                <button
                  key={mood}
                  onClick={() => setCurrentMood(mood)}
                  className={`px-4 py-2 rounded-xl text-sm transition-all ${
                    currentMood === mood 
                      ? 'bg-purple-500 text-white shadow-md' 
                      : 'bg-white text-gray-700 hover:bg-purple-100'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={newEntry}
            onChange={(e) => setNewEntry(e.target.value)}
            placeholder="Write about your day, thoughts, or feelings..."
            className="w-full p-4 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none resize-none"
            rows="4"
          />
          <button
            onClick={addEntry}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Save Entry 📖
          </button>
        </div>

        <div className="space-y-4 mt-6">
          {journalEntries.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Book size={48} className="mx-auto mb-3 opacity-30" />
              <p>Start journaling your thoughts! ✍️</p>
            </div>
          ) : (
            journalEntries.slice().reverse().map(entry => (
              <div key={entry.id} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 shadow-md">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    {entry.mood && <span className="text-2xl mb-2 block">{entry.mood.split(' ')[0]}</span>}
                    <span className="text-sm text-gray-500">{entry.date}</span>
                  </div>
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-red-400 hover:text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
                <p className="text-gray-700 whitespace-pre-wrap">{entry.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl">
        {/* Content */}
        <div className="pb-20">
          {activeTab === 'home' && <HomeTab />}
          {activeTab === 'romance' && <RomanceTab />}
          {activeTab === 'memories' && <MemoriesTab />}
          {activeTab === 'tasks' && <TasksTab />}
          {activeTab === 'journal' && <JournalTab />}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-lg">
          <div className="flex justify-around items-center py-3">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'home' ? 'text-pink-500 bg-pink-50' : 'text-gray-400'
              }`}
            >
              <Heart size={24} fill={activeTab === 'home' ? 'currentColor' : 'none'} />
              <span className="text-xs font-medium">Home</span>
            </button>
            
            <button
              onClick={() => setActiveTab('romance')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'romance' ? 'text-red-500 bg-red-50' : 'text-gray-400'
              }`}
            >
              <MessageCircle size={24} />
              <span className="text-xs font-medium">Notes</span>
            </button>
            
            <button
              onClick={() => setActiveTab('memories')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'memories' ? 'text-blue-500 bg-blue-50' : 'text-gray-400'
              }`}
            >
              <Image size={24} />
              <span className="text-xs font-medium">Memories</span>
            </button>
            
            <button
              onClick={() => setActiveTab('tasks')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'tasks' ? 'text-green-500 bg-green-50' : 'text-gray-400'
              }`}
            >
              <CheckSquare size={24} />
              <span className="text-xs font-medium">Tasks</span>
            </button>
            
            <button
              onClick={() => setActiveTab('journal')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                activeTab === 'journal' ? 'text-purple-500 bg-purple-50' : 'text-gray-400'
              }`}
            >
              <Book size={24} />
              <span className="text-xs font-medium">Journal</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
