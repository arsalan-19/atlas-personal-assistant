import React, { useState } from 'react';

// --- HYBRID COMPONENT RESOLVER ---
// Safely detects if we are running on a real mobile device (ReactNative) or a web-preview browser
let isReactNative = typeof navigator !== 'undefined' && navigator.product === 'ReactNative';

let View, Text, ScrollView, TouchableOpacity, TextInput, SafeAreaView, KeyboardAvoidingView, StyleSheet, Platform;

// Helper to flatten nested style arrays for safe HTML rendering on Web
const flattenStyle = (style) => {
  if (!style) return {};
  if (Array.isArray(style)) {
    return style.reduce((acc, curr) => {
      if (curr && typeof curr === 'object') {
        return { ...acc, ...curr };
      }
      return acc;
    }, {});
  }
  if (typeof style === 'object') {
    return style;
  }
  return {};
};

if (isReactNative) {
  try {
    const RN = require('react-native');
    View = RN.View;
    Text = RN.Text;
    ScrollView = RN.ScrollView;
    TouchableOpacity = RN.TouchableOpacity;
    TextInput = RN.TextInput;
    SafeAreaView = RN.SafeAreaView;
    KeyboardAvoidingView = RN.KeyboardAvoidingView;
    StyleSheet = RN.StyleSheet;
    Platform = RN.Platform;
  } catch (e) {
    // Fail-safe fallback if require fails on native
    isReactNative = false;
  }
}

if (!isReactNative) {
  // Web browser fallbacks for preview compiler rendering
  Platform = { OS: 'web' };
  StyleSheet = {
    create: (styles) => styles
  };
  
  // Custom styled tags for web simulation
  View = ({ style, children, ...props }) => (
    <div style={flattenStyle(style)} {...props}>
      {children}
    </div>
  );
  Text = ({ style, children, ...props }) => (
    <span style={{ display: 'inline-block', ...flattenStyle(style) }} {...props}>
      {children}
    </span>
  );
  ScrollView = ({ style, children, ...props }) => (
    <div style={{ overflowY: 'auto', flex: 1, ...flattenStyle(style) }} {...props}>
      {children}
    </div>
  );
  TouchableOpacity = ({ style, children, onPress, ...props }) => (
    <button 
      onClick={onPress} 
      style={{ 
        background: 'none', 
        border: 'none', 
        padding: 0, 
        cursor: 'pointer', 
        textAlign: 'left', 
        display: 'flex', 
        ...flattenStyle(style) 
      }} 
      {...props}
    >
      {children}
    </button>
  );
  TextInput = ({ style, value, onChangeText, placeholderTextColor, ...props }) => (
    <input 
      value={value} 
      onChange={(e) => onChangeText && onChangeText(e.target.value)} 
      style={{ outline: 'none', ...flattenStyle(style) }} 
      {...props} 
    />
  );
  SafeAreaView = ({ style, children, ...props }) => (
    <div style={{ flex: 1, ...flattenStyle(style) }} {...props}>
      {children}
    </div>
  );
  KeyboardAvoidingView = ({ style, children, ...props }) => (
    <div style={{ flex: 1, ...flattenStyle(style) }} {...props}>
      {children}
    </div>
  );
}

const CATEGORIES = {
  Work: { label: '💻 Deep Work', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.15)' },
  Health: { label: '🏋️ Health', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
  Leisure: { label: '🎮 Leisure', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
  Sleep: { label: '🌙 Recovery', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.15)' }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('timeline'); // timeline, tasks, health, expenses, ai
  
  // Timetable
  const [schedule, setSchedule] = useState([
    { id: '1', title: 'Quality Sleep & Restoration', start: '00:00', end: '07:30', category: 'Sleep' },
    { id: '2', title: 'Morning Nutrition Prep', start: '08:00', end: '09:00', category: 'Health' },
    { id: '3', title: 'Core Work Segment: Coding', start: '09:30', end: '13:00', category: 'Work' },
    { id: '4', title: 'Power Nap & Mind Gym', start: '13:00', end: '14:00', category: 'Leisure' }
  ]);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventStart, setNewEventStart] = useState('09:00');
  const [newEventEnd, setNewEventEnd] = useState('10:00');
  const [newEventCat, setNewEventCat] = useState('Work');

  // Tasks
  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Finalize Mobile Prototype', completed: false, priority: 'High' },
    { id: 't2', title: 'Cardio Session (Steady Run)', completed: true, priority: 'Medium' },
    { id: 't3', title: 'Review Gmail Weekly Subscriptions', completed: false, priority: 'Low' }
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Health
  const [calorieGoal, setCalorieGoal] = useState(2500);
  const [caloriesConsumed, setCaloriesConsumed] = useState(1240);
  const [waterDrank, setWaterDrank] = useState(1250); // ml

  // Financials & Gmail
  const [budgetLimit, setBudgetLimit] = useState(150);
  const [gmailConnected, setGmailConnected] = useState(false);
  const [expenses, setExpenses] = useState([
    { id: 'e1', desc: '☕ Blue Bottle Coffee', amount: 6.80, time: '08:15' },
    { id: 'e2', desc: '🚗 Uber Trip to Office', amount: 18.50, time: '09:12' }
  ]);
  const [newExpDesc, setNewExpDesc] = useState('');
  const [newExpAmt, setNewExpAmt] = useState('');

  // AI Chat Messages
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', sender: 'ai', text: 'Greetings! I am ATLAS. I have evaluated your schedule, checked your active list, tracked your hydration, and scanned your logged expenses. Ask me anything!' }
  ]);

  // Function to add dynamic timetable events
  const addEvent = () => {
    if (!newEventTitle.trim()) return;
    const added = {
      id: Date.now().toString(),
      title: newEventTitle,
      start: newEventStart,
      end: newEventEnd,
      category: newEventCat
    };
    setSchedule([...schedule, added].sort((a, b) => a.start.localeCompare(b.start)));
    setNewEventTitle('');
  };

  // Function to add task goals
  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const added = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      priority: 'Medium'
    };
    setTasks([...tasks, added]);
    setNewTaskTitle('');
  };

  // Function to add manual costs
  const addExpense = () => {
    const amt = parseFloat(newExpAmt);
    if (!newExpDesc.trim() || isNaN(amt)) return;
    const added = {
      id: Date.now().toString(),
      desc: newExpDesc,
      amount: amt,
      time: 'Just now'
    };
    setExpenses([added, ...expenses]);
    setNewExpDesc('');
    setNewExpAmt('');
  };

  // Function to simulate secure Gmail purchase receipt scraping
  const syncGmailReceipts = () => {
    if (gmailConnected) {
      setGmailConnected(false);
      setExpenses(expenses.filter(e => !e.id.startsWith('gm-')));
    } else {
      setGmailConnected(true);
      const mockReceipts = [
        { id: 'gm-r1', desc: '🍔 Grubhub: Salad Lunch', amount: 24.50, time: '12:45' },
        { id: 'gm-r2', desc: '⚡ Spotify Monthly Premium', amount: 14.99, time: '06:02' }
      ];
      setExpenses([...mockReceipts, ...expenses]);
    }
  };

  // Chat message sending to AI Coach
  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = { id: Date.now().toString(), sender: 'user', text: chatInput };
    setMessages(prev => [...prev, userMsg]);
    setChatInput('');

    setTimeout(() => {
      let coachResponse = "Excellent tracking today. Let's maintain this momentum!";
      const lowerQuery = chatInput.toLowerCase();
      const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

      if (lowerQuery.includes('budget') || lowerQuery.includes('money') || lowerQuery.includes('spend')) {
        if (totalSpent > budgetLimit) {
          coachResponse = `⚠️ budget alert: You have spent $${totalSpent.toFixed(2)}, which is over your $${budgetLimit} daily savings cap! I advise skipping any premium dinners tonight.`;
        } else {
          coachResponse = `✅ Financial Status: You have spent $${totalSpent.toFixed(2)} out of your $${budgetLimit} daily limit. You have a safe surplus of $${(budgetLimit - totalSpent).toFixed(2)} left!`;
        }
      } else if (lowerQuery.includes('calorie') || lowerQuery.includes('eat') || lowerQuery.includes('food')) {
        coachResponse = `🍎 Energy Report: You have consumed ${caloriesConsumed} kcal. You have ${calorieGoal - caloriesConsumed} kcal remaining to reach your goals. Add avocado toast if you need quality fuel!`;
      } else if (lowerQuery.includes('task') || lowerQuery.includes('todo')) {
        const remaining = tasks.filter(t => !t.completed).length;
        coachResponse = `📝 Agenda Status: You have completed ${tasks.filter(t => t.completed).length} items. You have ${remaining} tasks remaining. Push hard to clear your schedule before sunset!`;
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: coachResponse
      }]);
    }, 1000);
  };

  const totalSpentVal = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}
      >
        {/* Main Application Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>ATLAS</Text>
            <Text style={styles.headerSubtitle}>AI PERSONAL & WEALTH COACH</Text>
          </View>
          <View style={styles.activePill}>
            <View style={styles.dot} />
            <Text style={styles.activeText}>ONLINE</Text>
          </View>
        </View>

        {/* Small quick stats banner */}
        <View style={styles.statsBanner}>
          <Text style={styles.bannerStatText}>🔥 {caloriesConsumed} / {calorieGoal} kcal</Text>
          <Text style={styles.bannerStatText}>💧 {waterDrank} ml</Text>
          <Text style={styles.bannerStatText}>💰 ${totalSpentVal.toFixed(2)} spent</Text>
        </View>

        {/* Main Content Area */}
        <ScrollView style={styles.mainScroll}>
          
          {/* TIMETABLE TAB */}
          {activeTab === 'timeline' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📅 Dynamic Timetable Tracker</Text>
              
              {/* Event Creator */}
              <View style={styles.miniForm}>
                <TextInput 
                  placeholder="What is happening? (e.g. Code Review)"
                  placeholderTextColor="#64748b"
                  style={styles.input}
                  value={newEventTitle}
                  onChangeText={setNewEventTitle}
                />
                <View style={styles.row}>
                  <TextInput 
                    placeholder="Start (09:00)"
                    placeholderTextColor="#64748b"
                    style={[styles.input, { flex: 1, marginRight: 5 }]}
                    value={newEventStart}
                    onChangeText={setNewEventStart}
                  />
                  <TextInput 
                    placeholder="End (10:00)"
                    placeholderTextColor="#64748b"
                    style={[styles.input, { flex: 1, marginLeft: 5 }]}
                    value={newEventEnd}
                    onChangeText={setNewEventEnd}
                  />
                </View>
                <TouchableOpacity style={styles.btn} onPress={addEvent}>
                  <Text style={styles.btnText}>+ Block Time</Text>
                </TouchableOpacity>
              </View>

              {/* Hourly Grid list */}
              {schedule.map(event => (
                <View key={event.id} style={styles.eventItem}>
                  <View style={[styles.eventTag, { backgroundColor: CATEGORIES[event.category]?.bg || 'rgba(255,255,255,0.1)' }]}>
                    <Text style={{ color: CATEGORIES[event.category]?.color || '#fff', fontSize: 10, fontWeight: '700' }}>
                      {CATEGORIES[event.category]?.label || event.category}
                    </Text>
                  </View>
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <Text style={styles.eventTime}>{event.start} - {event.end}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* TASKS MATRIX TAB */}
          {activeTab === 'tasks' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>📝 Tasks & Priorities</Text>
              
              <View style={styles.miniForm}>
                <TextInput 
                  placeholder="Create high-level goal..."
                  placeholderTextColor="#64748b"
                  style={styles.input}
                  value={newTaskTitle}
                  onChangeText={setNewTaskTitle}
                />
                <TouchableOpacity style={[styles.btn, { backgroundColor: '#6366f1' }]} onPress={addTask}>
                  <Text style={styles.btnText}>Add Priority Task</Text>
                </TouchableOpacity>
              </View>

              {tasks.map(task => (
                <TouchableOpacity 
                  key={task.id} 
                  style={styles.taskItem}
                  onPress={() => {
                    setTasks(tasks.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t));
                  }}
                >
                  <Text style={{ fontSize: 18, marginRight: 10 }}>
                    {task.completed ? '✅' : '⬜'}
                  </Text>
                  <Text style={[styles.taskText, task.completed && styles.strikeThrough]}>
                    {task.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* HEALTH LOGS TAB */}
          {activeTab === 'health' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>💪 Physical & Energy Goals</Text>
              
              <View style={styles.metricRow}>
                <View style={styles.metricBox}>
                  <Text style={styles.metricLabel}>Daily Energy Intake</Text>
                  <Text style={styles.metricValue}>{caloriesConsumed} <Text style={{ fontSize: 11 }}>kcal</Text></Text>
                  <TouchableOpacity style={styles.pillBtn} onPress={() => setCaloriesConsumed(caloriesConsumed + 320)}>
                    <Text style={styles.pillBtnText}>Log Toast (+320)</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.metricBox}>
                  <Text style={styles.metricLabel}>Hydration levels</Text>
                  <Text style={styles.metricValue}>{waterDrank} <Text style={{ fontSize: 11 }}>ml</Text></Text>
                  <TouchableOpacity style={styles.pillBtn} onPress={() => setWaterDrank(waterDrank + 250)}>
                    <Text style={styles.pillBtnText}>Drink 250ml</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}

          {/* EXPENSES & GMAIL READER TAB */}
          {activeTab === 'expenses' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>💰 Financials & Gmail Sync</Text>

              <TouchableOpacity 
                style={[styles.gmailBtn, gmailConnected && styles.gmailConnectedBtn]} 
                onPress={syncGmailReceipts}
              >
                <Text style={styles.gmailBtnText}>
                  {gmailConnected ? '🔴 Disconnect Gmail Scraper' : '📩 Sync Gmail Purchase Receipts'}
                </Text>
              </TouchableOpacity>

              {/* Log Manual Cost */}
              <View style={styles.miniForm}>
                <Text style={styles.subLabel}>LOG MANUAL COST</Text>
                <TextInput 
                  placeholder="Where did you spend? (e.g. Cafe)"
                  placeholderTextColor="#64748b"
                  style={styles.input}
                  value={newExpDesc}
                  onChangeText={setNewExpDesc}
                />
                <TextInput 
                  placeholder="Cost Amount (e.g. 5.99)"
                  placeholderTextColor="#64748b"
                  style={styles.input}
                  value={newExpAmt}
                  onChangeText={setNewExpAmt}
                />
                <TouchableOpacity style={[styles.btn, { backgroundColor: '#f43f5e' }]} onPress={addExpense}>
                  <Text style={styles.btnText}>Log Expense</Text>
                </TouchableOpacity>
              </View>

              {/* Ledger */}
              <Text style={styles.ledgerHeader}>RECENT LEDGER ITEMS</Text>
              {expenses.map(exp => (
                <View key={exp.id} style={styles.ledgerItem}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.ledgerDesc}>
                      {exp.desc} {exp.id.startsWith('gm-') && '✨📩'}
                    </Text>
                    <Text style={styles.ledgerTime}>{exp.time}</Text>
                  </View>
                  <Text style={styles.ledgerAmount}>-${exp.amount.toFixed(2)}</Text>
                </View>
              ))}
            </View>
          )}

          {/* CONVERSATIONAL AI COACH TAB */}
          {activeTab === 'ai' && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>🤖 ATLAS AI Coach Partner</Text>
              
              <View style={styles.chatArea}>
                {messages.map(msg => (
                  <View 
                    key={msg.id} 
                    style={[
                      styles.chatBubble, 
                      msg.sender === 'user' ? styles.userBubble : styles.aiBubble
                    ]}
                  >
                    <Text style={[
                      styles.chatText,
                      msg.sender === 'user' ? { color: '#fff' } : { color: '#e2e8f0' }
                    ]}>
                      {msg.text}
                    </Text>
                  </View>
                ))}
              </View>

              <View style={styles.chatInputRow}>
                <TextInput 
                  placeholder="Ask Atlas about your Day or Budget..."
                  placeholderTextColor="#64748b"
                  style={styles.chatInput}
                  value={chatInput}
                  onChangeText={setChatInput}
                />
                <TouchableOpacity style={styles.chatSendBtn} onPress={sendChatMessage}>
                  <Text style={{ fontSize: 16, color: '#fff' }}>💬</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

        </ScrollView>

        {/* BOTTOM NAVIGATION TABS BAR */}
        <View style={styles.tabBar}>
          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'timeline' && styles.activeTabButton]} 
            onPress={() => setActiveTab('timeline')}
          >
            <Text style={styles.tabIcon}>📅</Text>
            <Text style={styles.tabLabel}>Timetable</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'tasks' && styles.activeTabButton]} 
            onPress={() => setActiveTab('tasks')}
          >
            <Text style={styles.tabIcon}>📝</Text>
            <Text style={styles.tabLabel}>Goals</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'health' && styles.activeTabButton]} 
            onPress={() => setActiveTab('health')}
          >
            <Text style={styles.tabIcon}>💪</Text>
            <Text style={styles.tabLabel}>Health</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'expenses' && styles.activeTabButton]} 
            onPress={() => setActiveTab('expenses')}
          >
            <Text style={styles.tabIcon}>💰</Text>
            <Text style={styles.tabLabel}>Finance</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, activeTab === 'ai' && styles.activeTabButton]} 
            onPress={() => setActiveTab('ai')}
          >
            <Text style={styles.tabIcon}>🤖</Text>
            <Text style={styles.tabLabel}>ATLAS</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0e17',
    display: 'flex',
    flexDirection: 'column',
    height: '100%'
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#1e293b'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 2
  },
  headerSubtitle: {
    fontSize: 8,
    fontWeight: '700',
    color: '#6366f1',
    letterSpacing: 1
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
    marginRight: 6
  },
  activeText: {
    fontSize: 8,
    fontWeight: '900',
    color: '#10b981'
  },
  statsBanner: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#141724',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: '#1e293b'
  },
  bannerStatText: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '700'
  },
  mainScroll: {
    flex: 1,
    padding: 15
  },
  card: {
    backgroundColor: '#141724',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 16,
    marginBottom: 20
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 15
  },
  miniForm: {
    marginBottom: 15
  },
  input: {
    backgroundColor: '#0c0e17',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 10,
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12,
    marginBottom: 10,
    width: '100%',
    boxSizing: 'border-box'
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10
  },
  btn: {
    backgroundColor: '#6366f1',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center'
  },
  btnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800'
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0c0e17',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  eventTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'center'
  },
  eventTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700'
  },
  eventTime: {
    color: '#64748b',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0c0e17',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 8
  },
  taskText: {
    color: '#e2e8f0',
    fontSize: 13,
    fontWeight: '600'
  },
  strikeThrough: {
    textDecorationLine: 'line-through',
    color: '#475569'
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#0c0e17',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'column'
  },
  metricLabel: {
    color: '#64748b',
    fontSize: 9,
    fontWeight: '700',
    marginBottom: 8
  },
  metricValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 12
  },
  pillBtn: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center'
  },
  pillBtnText: {
    color: '#6366f1',
    fontSize: 9,
    fontWeight: '800'
  },
  gmailBtn: {
    backgroundColor: '#e11d48',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    width: '100%'
  },
  gmailConnectedBtn: {
    backgroundColor: 'rgba(225, 29, 72, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(225, 29, 72, 0.4)'
  },
  gmailBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800'
  },
  subLabel: {
    color: '#64748b',
    fontSize: 9,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 1
  },
  ledgerHeader: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1
  },
  ledgerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0c0e17',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  ledgerDesc: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700'
  },
  ledgerTime: {
    color: '#475569',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 2
  },
  ledgerAmount: {
    color: '#f43f5e',
    fontSize: 12,
    fontWeight: '800'
  },
  chatArea: {
    backgroundColor: '#0c0e17',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 12,
    minHeight: 180,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    marginBottom: 10
  },
  chatBubble: {
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    maxWidth: '85%'
  },
  aiBubble: {
    backgroundColor: '#1e293b',
    alignSelf: 'flex-start'
  },
  userBubble: {
    backgroundColor: '#6366f1',
    alignSelf: 'flex-end'
  },
  chatText: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '600'
  },
  chatInputRow: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    width: '100%'
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#0c0e17',
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRadius: 10,
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12,
    marginRight: 8,
    boxSizing: 'border-box'
  },
  chatSendBtn: {
    backgroundColor: '#6366f1',
    borderRadius: 10,
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    display: 'flex'
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#141724',
    borderTopWidth: 1,
    borderColor: '#1e293b',
    paddingVertical: 8,
    justifyContent: 'space-around',
    width: '100%',
    display: 'flex'
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
    width: 65,
    display: 'flex',
    flexDirection: 'column'
  },
  activeTabButton: {
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderRadius: 10
  },
  tabIcon: {
    fontSize: 16,
    marginBottom: 3
  },
  tabLabel: {
    fontSize: 8,
    fontWeight: '700',
    color: '#94a3b8'
  }
});