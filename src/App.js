import React, { useState } from 'react';
import './App.css';

// Interview Questions Data
const interviewQuestions = {
  components: {
    title: "React Components",
    icon: "🧩",
    color: "#10b981",
    questions: [
      {
        id: 1,
        difficulty: "Easy",
        question: "What is a React Component?",
        answer: `A React component is a reusable piece of UI that can contain its own structure (JSX), styling, and logic. Components are the building blocks of any React application.

There are two types of components:
1. **Functional Components** - JavaScript functions that return JSX
2. **Class Components** - ES6 classes that extend React.Component`,
        code: `// Functional Component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Class Component
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}`
      },
      {
        id: 2,
        difficulty: "Easy",
        question: "What is the difference between Functional and Class Components?",
        answer: `**Functional Components:**
• Simple JavaScript functions
• Use Hooks for state and lifecycle (useState, useEffect)
• No 'this' keyword needed
• Easier to read and test
• Better performance (slightly)

**Class Components:**
• ES6 classes extending React.Component
• Use this.state and this.setState()
• Have lifecycle methods (componentDidMount, etc.)
• Require 'this' binding for methods
• More verbose syntax`,
        code: `// Functional Component with Hooks
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);
  
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// Class Component
class Counter extends React.Component {
  state = { count: 0 };
  
  componentDidUpdate() {
    document.title = \`Count: \${this.state.count}\`;
  }
  
  render() {
    return (
      <button onClick={() => this.setState({ count: this.state.count + 1 })}>
        {this.state.count}
      </button>
    );
  }
}`
      },
      {
        id: 3,
        difficulty: "Medium",
        question: "What are Pure Components in React?",
        answer: `A Pure Component is a component that renders the same output for the same state and props. React.PureComponent is similar to React.Component but implements shouldComponentUpdate() with a shallow prop and state comparison.

**Benefits:**
• Prevents unnecessary re-renders
• Improves performance
• Automatic shallow comparison

**When to use:**
• When component renders same output for same props/state
• For performance optimization
• When props/state are simple (not deeply nested)`,
        code: `// Class Pure Component
class MyPureComponent extends React.PureComponent {
  render() {
    return <div>{this.props.name}</div>;
  }
}

// Functional equivalent using React.memo
const MyPureComponent = React.memo(function MyComponent(props) {
  return <div>{props.name}</div>;
});

// With custom comparison
const MyComponent = React.memo(
  function MyComponent(props) {
    return <div>{props.name}</div>;
  },
  (prevProps, nextProps) => {
    return prevProps.name === nextProps.name;
  }
);`
      },
      {
        id: 4,
        difficulty: "Medium",
        question: "What is the difference between Controlled and Uncontrolled Components?",
        answer: `**Controlled Components:**
• Form data is handled by React state
• Value is controlled via value={state}
• Every change triggers onChange → setState
• React is the "single source of truth"

**Uncontrolled Components:**
• Form data is handled by the DOM
• Use refs to access values
• Use defaultValue for initial value
• DOM is the "source of truth"

**When to use Controlled:** Real-time validation, dynamic inputs
**When to use Uncontrolled:** File inputs, simple forms, integrating non-React code`,
        code: `// Controlled Component
function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <input 
      value={value} 
      onChange={(e) => setValue(e.target.value)} 
    />
  );
}

// Uncontrolled Component
function UncontrolledInput() {
  const inputRef = useRef(null);
  
  const handleSubmit = () => {
    console.log(inputRef.current.value);
  };
  
  return <input ref={inputRef} defaultValue="" />;
}`
      },
      {
        id: 5,
        difficulty: "Hard",
        question: "What are Higher-Order Components (HOC)?",
        answer: `A Higher-Order Component is a function that takes a component and returns a new component with additional props or functionality. HOCs are used for cross-cutting concerns like:

• Code reuse and logic sharing
• Adding authentication checks
• Logging and analytics
• Loading states
• Error boundaries

**Pattern:** const EnhancedComponent = higherOrderComponent(WrappedComponent);

**Note:** HOCs don't modify the original component; they compose it by wrapping it in a container component.`,
        code: `// HOC Example - Adding loading state
function withLoading(WrappedComponent) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <WrappedComponent {...props} />;
  };
}

// Usage
const UserListWithLoading = withLoading(UserList);

// In parent component
<UserListWithLoading 
  isLoading={loading} 
  users={users} 
/>

// HOC for authentication
function withAuth(WrappedComponent) {
  return function AuthComponent(props) {
    const isAuthenticated = useAuth();
    
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    
    return <WrappedComponent {...props} />;
  };
}`
      },
      {
        id: 6,
        difficulty: "Hard",
        question: "What are Render Props in React?",
        answer: `Render Props is a pattern where a component's prop is a function that returns a React element. This technique allows sharing code between components using a prop whose value is a function.

**Use Cases:**
• Sharing stateful logic between components
• Cross-cutting concerns
• Alternative to HOCs
• More flexible than HOCs in some cases

**Common Examples:**
• Mouse position tracking
• Data fetching
• Form handling`,
        code: `// Render Props Pattern
class MouseTracker extends React.Component {
  state = { x: 0, y: 0 };

  handleMouseMove = (event) => {
    this.setState({
      x: event.clientX,
      y: event.clientY
    });
  };

  render() {
    return (
      <div onMouseMove={this.handleMouseMove}>
        {/* Render prop - calling the function prop */}
        {this.props.render(this.state)}
      </div>
    );
  }
}

// Usage
<MouseTracker
  render={({ x, y }) => (
    <h1>Mouse position: {x}, {y}</h1>
  )}
/>

// Can also use children as render prop
<MouseTracker>
  {({ x, y }) => <h1>Position: {x}, {y}</h1>}
</MouseTracker>`
      }
    ]
  },
  lifecycle: {
    title: "Lifecycle Methods",
    icon: "🔄",
    color: "#3b82f6",
    questions: [
      {
        id: 7,
        difficulty: "Easy",
        question: "What are React Lifecycle Methods?",
        answer: `Lifecycle methods are special methods in class components that run at specific times during a component's life:

**Mounting (Birth):**
• constructor() - Initialize state, bind methods
• render() - Return JSX
• componentDidMount() - Component is in DOM, fetch data

**Updating (Growth):**
• shouldComponentUpdate() - Control re-rendering
• render() - Re-render with new data
• componentDidUpdate() - React to changes

**Unmounting (Death):**
• componentWillUnmount() - Cleanup (timers, subscriptions)`,
        code: `class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { data: null };
    console.log('1. Constructor');
  }

  componentDidMount() {
    console.log('3. Component Did Mount');
    // Fetch data, set up subscriptions
    this.fetchData();
  }

  componentDidUpdate(prevProps, prevState) {
    console.log('Component Did Update');
    if (prevProps.id !== this.props.id) {
      this.fetchData();
    }
  }

  componentWillUnmount() {
    console.log('Component Will Unmount');
    // Cleanup
    clearInterval(this.timer);
  }

  render() {
    console.log('2. Render');
    return <div>{this.state.data}</div>;
  }
}`
      },
      {
        id: 8,
        difficulty: "Easy",
        question: "What is the purpose of constructor() in React?",
        answer: `The constructor is the first method called when a component is created. It's used for:

**1. Initializing State:**
• Only place to directly assign this.state
• Set initial values

**2. Binding Methods:**
• Bind event handlers to 'this'
• Required for class methods

**3. Receiving Props:**
• Must call super(props) first
• Access this.props in constructor

**Rules:**
• Always call super(props) first
• Don't call setState() here
• Don't cause side effects`,
        code: `class MyComponent extends React.Component {
  constructor(props) {
    // Must call super(props) first!
    super(props);
    
    // Initialize state
    this.state = {
      count: 0,
      name: props.initialName,
      items: []
    };
    
    // Bind methods
    this.handleClick = this.handleClick.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }
  
  handleClick() {
    this.setState({ count: this.state.count + 1 });
  }
  
  render() {
    return <button onClick={this.handleClick}>{this.state.count}</button>;
  }
}`
      },
      {
        id: 9,
        difficulty: "Easy",
        question: "What is componentDidMount() and when is it called?",
        answer: `componentDidMount() is called immediately after a component is mounted (inserted into the DOM tree). It's the perfect place for:

**Use Cases:**
• Fetching data from APIs
• Setting up subscriptions (WebSocket, events)
• Initializing third-party libraries
• Starting timers/intervals
• DOM manipulation (if needed)

**Key Points:**
• Called only once after first render
• Component is guaranteed to be in the DOM
• Safe to call setState() (triggers re-render)
• Don't forget to cleanup in componentWillUnmount`,
        code: `class DataFetcher extends React.Component {
  state = { users: [], loading: true };

  componentDidMount() {
    // ✅ Fetch data
    fetch('/api/users')
      .then(res => res.json())
      .then(users => this.setState({ users, loading: false }));
    
    // ✅ Set up subscription
    this.subscription = API.subscribe(this.handleUpdate);
    
    // ✅ Start timer
    this.timer = setInterval(() => {
      this.tick();
    }, 1000);
    
    // ✅ Add event listener
    window.addEventListener('resize', this.handleResize);
  }

  componentWillUnmount() {
    // ✅ Cleanup everything!
    this.subscription.unsubscribe();
    clearInterval(this.timer);
    window.removeEventListener('resize', this.handleResize);
  }
}`
      },
      {
        id: 10,
        difficulty: "Medium",
        question: "What is shouldComponentUpdate() and how does it work?",
        answer: `shouldComponentUpdate(nextProps, nextState) is called before rendering when new props or state are received. It returns a boolean:

• **return true** → Component will re-render (default)
• **return false** → Skip render and componentDidUpdate

**Purpose:**
• Performance optimization
• Prevent unnecessary re-renders
• Compare current vs next props/state

**Alternatives:**
• React.PureComponent - automatic shallow comparison
• React.memo() - for functional components

**Warning:** Use carefully; can introduce bugs if you prevent necessary updates`,
        code: `class OptimizedList extends React.Component {
  shouldComponentUpdate(nextProps, nextState) {
    // Only re-render if items array changed
    if (nextProps.items !== this.props.items) {
      return true;
    }
    
    // Only re-render if selected item changed
    if (nextState.selectedId !== this.state.selectedId) {
      return true;
    }
    
    // Skip render for other changes
    return false;
  }
  
  render() {
    return (
      <ul>
        {this.props.items.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    );
  }
}

// Simpler alternative: PureComponent
class OptimizedList extends React.PureComponent {
  render() {
    // Automatically skips render if props/state shallow equal
    return <ul>{/* ... */}</ul>;
  }
}`
      },
      {
        id: 11,
        difficulty: "Medium",
        question: "What is componentDidUpdate() and when should you use it?",
        answer: `componentDidUpdate(prevProps, prevState, snapshot) is called immediately after updating occurs (not on initial render).

**Use Cases:**
• Fetch new data when props change
• Update DOM based on prop changes
• Perform side effects after state changes
• Network requests based on comparison

**Important Rules:**
• Always compare prev and current values
• Wrap setState() in conditions to avoid infinite loops
• Not called on initial render
• Can access previous props and state`,
        code: `class UserProfile extends React.Component {
  componentDidUpdate(prevProps, prevState) {
    // ✅ Fetch new data when user ID changes
    if (prevProps.userId !== this.props.userId) {
      this.fetchUserData(this.props.userId);
    }
    
    // ✅ Update document title when name changes
    if (prevState.userName !== this.state.userName) {
      document.title = this.state.userName;
    }
    
    // ✅ Scroll to top when page changes
    if (prevProps.page !== this.props.page) {
      window.scrollTo(0, 0);
    }
    
    // ⚠️ WRONG - causes infinite loop!
    // this.setState({ updated: true });
    
    // ✅ CORRECT - with condition
    if (prevState.count !== this.state.count) {
      this.logAnalytics(this.state.count);
    }
  }
}`
      },
      {
        id: 12,
        difficulty: "Medium",
        question: "What is componentWillUnmount() and why is it important?",
        answer: `componentWillUnmount() is called immediately before a component is unmounted and destroyed. It's crucial for cleanup to prevent memory leaks.

**Must Clean Up:**
• Timers (clearInterval, clearTimeout)
• Event listeners (removeEventListener)
• Subscriptions (WebSocket, API subscriptions)
• Network request cancellation
• Third-party library cleanup

**Rules:**
• Don't call setState() - component is being destroyed
• Called only once before removal
• Failing to cleanup causes memory leaks
• Match every setup in componentDidMount with cleanup here`,
        code: `class ChatRoom extends React.Component {
  componentDidMount() {
    // Set up resources
    this.socket = new WebSocket('ws://chat.server.com');
    this.socket.onmessage = this.handleMessage;
    
    this.interval = setInterval(this.ping, 30000);
    
    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);
    
    this.abortController = new AbortController();
  }

  componentWillUnmount() {
    // ✅ Close WebSocket
    this.socket.close();
    
    // ✅ Clear interval
    clearInterval(this.interval);
    
    // ✅ Remove event listeners
    window.removeEventListener('online', this.handleOnline);
    window.removeEventListener('offline', this.handleOffline);
    
    // ✅ Cancel pending fetch requests
    this.abortController.abort();
    
    console.log('Cleanup complete!');
  }
}`
      },
      {
        id: 13,
        difficulty: "Hard",
        question: "How do you replicate lifecycle methods with useEffect Hook?",
        answer: `The useEffect Hook can replicate all lifecycle methods in functional components:

**componentDidMount:** useEffect with empty dependency array
**componentDidUpdate:** useEffect with dependencies
**componentWillUnmount:** Return cleanup function from useEffect

**Key Differences:**
• useEffect runs after render (not before)
• Can have multiple useEffect hooks (separation of concerns)
• Dependencies control when effect runs
• Cleanup runs before each re-run and on unmount`,
        code: `function LifecycleWithHooks({ userId }) {
  const [data, setData] = useState(null);

  // componentDidMount - runs once on mount
  useEffect(() => {
    console.log('Component mounted');
    initializeAnalytics();
  }, []); // Empty array = mount only

  // componentDidMount + componentDidUpdate for userId
  useEffect(() => {
    console.log('Fetching user:', userId);
    fetchUser(userId).then(setData);
  }, [userId]); // Runs when userId changes

  // componentDidUpdate - runs on every render
  useEffect(() => {
    console.log('Component updated');
  }); // No dependency array = every render

  // componentWillUnmount + cleanup
  useEffect(() => {
    const subscription = API.subscribe(handleUpdate);
    const timer = setInterval(tick, 1000);
    
    // Cleanup function = componentWillUnmount
    return () => {
      subscription.unsubscribe();
      clearInterval(timer);
      console.log('Cleanup!');
    };
  }, []);

  return <div>{data}</div>;
}`
      }
    ]
  },
  stateProps: {
    title: "State & Props",
    icon: "📦",
    color: "#f59e0b",
    questions: [
      {
        id: 14,
        difficulty: "Easy",
        question: "What is the difference between State and Props?",
        answer: `**Props (Properties):**
• Passed from parent to child
• Read-only (immutable)
• Used to configure components
• Changes trigger re-render
• Like function parameters

**State:**
• Managed within the component
• Can be changed with setState/useState
• Private to the component
• Changes trigger re-render
• Like variables in a function

**Key Rule:** Props flow down, State is local`,
        code: `// Props - passed from parent
function Greeting({ name, age }) {  // Props
  return <h1>Hello, {name}! Age: {age}</h1>;
}

// Usage
<Greeting name="John" age={25} />

// State - managed internally
function Counter() {
  const [count, setCount] = useState(0);  // State
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}

// Combined: Props + State
function UserCard({ userId }) {  // userId is a prop
  const [user, setUser] = useState(null);  // user is state
  
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  
  return <div>{user?.name}</div>;
}`
      },
      {
        id: 15,
        difficulty: "Easy",
        question: "Why should we not modify state directly?",
        answer: `You should never modify state directly because:

**1. No Re-render:**
Direct mutation doesn't trigger re-render, so UI won't update

**2. Lost Updates:**
React may batch updates; direct mutation can be overwritten

**3. Debugging Issues:**
Makes it hard to track state changes

**4. Performance Issues:**
React's optimization relies on detecting new state objects

**Correct Approach:**
Always use setState() or useState setter functions`,
        code: `// ❌ WRONG - Direct mutation
this.state.count = 5;
this.state.items.push(newItem);
this.state.user.name = 'John';

// ✅ CORRECT - Using setState
this.setState({ count: 5 });
this.setState(prev => ({
  items: [...prev.items, newItem]
}));
this.setState(prev => ({
  user: { ...prev.user, name: 'John' }
}));

// ❌ WRONG with Hooks
const [items, setItems] = useState([]);
items.push(newItem);  // Direct mutation!

// ✅ CORRECT with Hooks
setItems([...items, newItem]);
setItems(prev => [...prev, newItem]);

// For objects
const [user, setUser] = useState({ name: '', age: 0 });
setUser({ ...user, name: 'John' });  // ✅ Create new object`
      },
      {
        id: 16,
        difficulty: "Medium",
        question: "What is Prop Drilling and how to avoid it?",
        answer: `**Prop Drilling** is passing props through multiple levels of components that don't need them, just to reach a deeply nested component.

**Problems:**
• Makes code harder to maintain
• Unnecessary re-renders
• Components become coupled
• Tedious to refactor

**Solutions:**
1. **Context API** - Share data across tree without passing props
2. **Redux/Zustand** - Global state management
3. **Component Composition** - Restructure component hierarchy
4. **Custom Hooks** - Share stateful logic`,
        code: `// ❌ PROP DRILLING - Bad
function App() {
  const [user, setUser] = useState({ name: 'John' });
  return <Layout user={user} />;  // Pass down
}
function Layout({ user }) {
  return <Sidebar user={user} />;  // Pass down
}
function Sidebar({ user }) {
  return <UserInfo user={user} />;  // Finally use it
}

// ✅ CONTEXT API - Good
const UserContext = createContext();

function App() {
  const [user, setUser] = useState({ name: 'John' });
  return (
    <UserContext.Provider value={user}>
      <Layout />  {/* No props needed! */}
    </UserContext.Provider>
  );
}

function UserInfo() {
  const user = useContext(UserContext);  // Access directly
  return <div>{user.name}</div>;
}

// ✅ COMPONENT COMPOSITION - Alternative
function App() {
  const [user, setUser] = useState({ name: 'John' });
  return (
    <Layout>
      <Sidebar>
        <UserInfo user={user} />
      </Sidebar>
    </Layout>
  );
}`
      },
      {
        id: 17,
        difficulty: "Medium",
        question: "What is the purpose of setState callback function?",
        answer: `setState accepts an optional callback function as its second argument that executes after the state update and re-render is complete.

**Use Cases:**
• Execute code after state is guaranteed to be updated
• Access the updated state value
• Perform side effects after update
• Make API calls based on new state

**Important:** In functional components with useState, use useEffect instead of callback`,
        code: `// Class Component - setState callback
class Counter extends React.Component {
  state = { count: 0 };
  
  increment = () => {
    this.setState(
      { count: this.state.count + 1 },
      () => {
        // This runs AFTER state is updated
        console.log('New count:', this.state.count);
        this.saveToServer(this.state.count);
      }
    );
    
    // This runs BEFORE state is updated!
    console.log('Current count:', this.state.count);
  };
}

// Functional Component - use useEffect instead
function Counter() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    // Runs after count updates
    console.log('Count updated:', count);
    saveToServer(count);
  }, [count]);
  
  const increment = () => {
    setCount(prev => prev + 1);
  };
}

// Functional setState with updater function
const [count, setCount] = useState(0);

// ❌ May have stale value in rapid clicks
setCount(count + 1);
setCount(count + 1); // Still uses old count!

// ✅ Always gets latest value
setCount(prev => prev + 1);
setCount(prev => prev + 1); // Correctly increments twice`
      }
    ]
  },
  advanced: {
    title: "Advanced Concepts",
    icon: "🚀",
    color: "#8b5cf6",
    questions: [
      {
        id: 18,
        difficulty: "Hard",
        question: "What is React Reconciliation?",
        answer: `Reconciliation is React's algorithm for updating the DOM efficiently. When state/props change, React creates a new Virtual DOM tree and compares it with the previous one.

**How it works:**
1. **Diffing Algorithm** - Compares old and new Virtual DOM trees
2. **Minimal Updates** - Only updates what actually changed
3. **Batching** - Groups multiple updates together

**Key Assumptions:**
• Different element types produce different trees
• Keys identify stable elements across renders
• Same component type = update, different type = remount`,
        code: `// React compares Virtual DOM trees

// Before update:
<div>
  <Counter count={1} />
  <Timer />
</div>

// After update:
<div>
  <Counter count={2} />  // Same type → Update props
  <Timer />              // Same → No change
</div>

// Keys help React identify list items
// ❌ Without keys - all items may re-render
{items.map(item => <Item data={item} />)}

// ✅ With keys - React tracks each item
{items.map(item => <Item key={item.id} data={item} />)}

// Why keys matter:
// Before: [A, B, C]
// After:  [A, C]  (B removed)

// Without key: React might update B→C, remove C
// With key: React knows to just remove B`
      },
      {
        id: 19,
        difficulty: "Hard",
        question: "What are Error Boundaries in React?",
        answer: `Error Boundaries are React components that catch JavaScript errors anywhere in their child component tree, log errors, and display a fallback UI.

**Can Catch:**
• Errors during rendering
• Errors in lifecycle methods
• Errors in constructors

**Cannot Catch:**
• Event handlers (use try/catch)
• Async code (promises, setTimeout)
• Server-side rendering
• Errors in the error boundary itself

**Note:** Only class components can be error boundaries (using componentDidCatch or getDerivedStateFromError)`,
        code: `class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  // Update state when error occurs
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // Log error details
  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error);
    console.error('Component stack:', errorInfo.componentStack);
    
    // Send to error tracking service
    logErrorToService(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Something went wrong!</h2>
          <button onClick={() => this.setState({ hasError: false })}>
            Try again
          </button>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Usage - wrap components that might error
function App() {
  return (
    <ErrorBoundary>
      <Header />
      <ErrorBoundary>
        <MainContent />  {/* Separate boundary */}
      </ErrorBoundary>
      <Footer />
    </ErrorBoundary>
  );
}`
      },
      {
        id: 20,
        difficulty: "Medium",
        question: "What is the purpose of React.Fragment?",
        answer: `React.Fragment lets you group multiple elements without adding extra nodes to the DOM. This is useful when:

• A component needs to return multiple elements
• You don't want unnecessary wrapper divs
• Mapping lists where wrapper would break HTML

**Syntax Options:**
1. <React.Fragment>...</React.Fragment>
2. <>...</> (short syntax, can't use keys)

**When to use:**
• Returning siblings from component
• Mapping arrays in tables
• Avoiding extra DOM nodes for styling/layout`,
        code: `// ❌ Problem: Extra div in DOM
function Columns() {
  return (
    <div>  {/* Unwanted wrapper */}
      <td>Hello</td>
      <td>World</td>
    </div>
  );
}

// ✅ Solution: Fragment
function Columns() {
  return (
    <React.Fragment>
      <td>Hello</td>
      <td>World</td>
    </React.Fragment>
  );
}

// ✅ Short syntax
function Columns() {
  return (
    <>
      <td>Hello</td>
      <td>World</td>
    </>
  );
}

// With key (can't use short syntax)
function Glossary({ items }) {
  return (
    <dl>
      {items.map(item => (
        <React.Fragment key={item.id}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}`
      },
      {
        id: 21,
        difficulty: "Medium",
        question: "What are Keys in React and why are they important?",
        answer: `Keys are special string attributes that help React identify which items in a list have changed, been added, or removed.

**Why Important:**
• Helps React's reconciliation algorithm
• Maintains component state correctly
• Improves performance by minimizing DOM operations

**Rules:**
• Must be unique among siblings
• Should be stable (don't use Math.random())
• Avoid using array index as key if list order changes
• Keys are not passed as props to components`,
        code: `// ✅ Good: Using unique ID
{users.map(user => (
  <UserCard key={user.id} user={user} />
))}

// ❌ Bad: Using index (problematic if list reorders)
{users.map((user, index) => (
  <UserCard key={index} user={user} />
))}

// Why index is bad - Example:
// Before: [{id:1, name:'A'}, {id:2, name:'B'}]
// After:  [{id:2, name:'B'}, {id:1, name:'A'}]
// With index keys: React thinks A→B and B→A (wrong!)
// With id keys: React knows items just moved

// ❌ Bad: Random keys cause remount every render
{users.map(user => (
  <UserCard key={Math.random()} user={user} />
))}

// Keys don't get passed as props
function UserCard({ key, user }) {
  console.log(key);  // undefined! Key is internal to React
  return <div>{user.name}</div>;
}

// If you need the key value, pass it separately
<UserCard key={user.id} id={user.id} user={user} />`
      },
      {
        id: 22,
        difficulty: "Hard",
        question: "What is React.lazy and Suspense?",
        answer: `React.lazy() enables code-splitting by loading components dynamically. Suspense displays a fallback while the lazy component loads.

**Benefits:**
• Reduces initial bundle size
• Faster initial page load
• Load components only when needed

**Use Cases:**
• Route-based code splitting
• Large components not needed immediately
• Modal dialogs, tabs, accordions

**Note:** React.lazy only works with default exports`,
        code: `// Dynamic import with React.lazy
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));
const Dashboard = React.lazy(() => import('./Dashboard'));

function App() {
  return (
    <div>
      <h1>My App</h1>
      
      {/* Suspense provides fallback UI while loading */}
      <Suspense fallback={<div>Loading...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}

// Route-based code splitting
const Home = React.lazy(() => import('./routes/Home'));
const About = React.lazy(() => import('./routes/About'));
const Dashboard = React.lazy(() => import('./routes/Dashboard'));

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

// Named exports need wrapper
// In HeavyComponent.js
export const HeavyComponent = () => { /* ... */ };

// Import file
const HeavyComponent = React.lazy(() => 
  import('./HeavyComponent').then(module => ({
    default: module.HeavyComponent
  }))
);`
      }
    ]
  }
};

// Question Card Component
function QuestionCard({ question, categoryColor, isExpanded, onToggle }) {
  const difficultyColors = {
    Easy: '#10b981',
    Medium: '#f59e0b',
    Hard: '#ef4444'
  };

  return (
    <div className={`question-card ${isExpanded ? 'expanded' : ''}`}>
      <div className="question-header" onClick={onToggle}>
        <div className="question-meta">
          <span 
            className="difficulty-badge"
            style={{ background: difficultyColors[question.difficulty] }}
          >
            {question.difficulty}
          </span>
          <span className="question-number">Q{question.id}</span>
        </div>
        <h3 className="question-text">{question.question}</h3>
        <span className={`expand-icon ${isExpanded ? 'rotated' : ''}`}>
          ▼
        </span>
      </div>
      
      {isExpanded && (
        <div className="answer-section">
          <div className="answer-content">
            <h4>💡 Answer:</h4>
            <div className="answer-text">
              {question.answer.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
          
          {question.code && (
            <div className="code-section">
              <h4>📝 Code Example:</h4>
              <pre><code>{question.code}</code></pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Category Section Component
function CategorySection({ category, data, expandedQuestions, toggleQuestion }) {
  return (
    <section className="category-section" style={{ '--category-color': data.color }}>
      <div className="category-header">
        <span className="category-icon">{data.icon}</span>
        <h2>{data.title}</h2>
        <span className="question-count">{data.questions.length} Questions</span>
      </div>
      
      <div className="questions-list">
        {data.questions.map(question => (
          <QuestionCard
            key={question.id}
            question={question}
            categoryColor={data.color}
            isExpanded={expandedQuestions.includes(question.id)}
            onToggle={() => toggleQuestion(question.id)}
          />
        ))}
      </div>
    </section>
  );
}

// Main App Component
function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedQuestions, setExpandedQuestions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const toggleQuestion = (id) => {
    setExpandedQuestions(prev => 
      prev.includes(id) 
        ? prev.filter(qId => qId !== id)
        : [...prev, id]
    );
  };

  const expandAll = () => {
    const allIds = Object.values(interviewQuestions)
      .flatMap(cat => cat.questions.map(q => q.id));
    setExpandedQuestions(allIds);
  };

  const collapseAll = () => {
    setExpandedQuestions([]);
  };

  // Filter questions based on search and difficulty
  const getFilteredQuestions = () => {
    let filtered = { ...interviewQuestions };
    
    Object.keys(filtered).forEach(key => {
      filtered[key] = {
        ...filtered[key],
        questions: filtered[key].questions.filter(q => {
          const matchesSearch = searchTerm === '' || 
            q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            q.answer.toLowerCase().includes(searchTerm.toLowerCase());
          
          const matchesDifficulty = difficultyFilter === 'all' || 
            q.difficulty === difficultyFilter;
          
          return matchesSearch && matchesDifficulty;
        })
      };
    });
    
    return filtered;
  };

  const filteredQuestions = getFilteredQuestions();
  
  const totalQuestions = Object.values(interviewQuestions)
    .reduce((sum, cat) => sum + cat.questions.length, 0);

  const filteredCount = Object.values(filteredQuestions)
    .reduce((sum, cat) => sum + cat.questions.length, 0);

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>
            <span className="react-icon">⚛️</span>
            React Interview Questions
          </h1>
          <p className="subtitle">Components & Lifecycle Methods - Master the Fundamentals</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{totalQuestions}</span>
              <span className="stat-label">Questions</span>
            </div>
            <div className="stat">
              <span className="stat-number">4</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat">
              <span className="stat-number">3</span>
              <span className="stat-label">Difficulty Levels</span>
            </div>
          </div>
        </div>
      </header>

      {/* Controls Section */}
      <div className="controls-section">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-btn" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>
        
        <div className="filter-group">
          <select 
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="difficulty-select"
          >
            <option value="all">All Levels</option>
            <option value="Easy">🟢 Easy</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Hard">🔴 Hard</option>
          </select>
          
          <div className="expand-controls">
            <button onClick={expandAll} className="control-btn">
              Expand All
            </button>
            <button onClick={collapseAll} className="control-btn">
              Collapse All
            </button>
          </div>
        </div>
        
        {searchTerm || difficultyFilter !== 'all' ? (
          <p className="filter-info">
            Showing {filteredCount} of {totalQuestions} questions
          </p>
        ) : null}
      </div>

      {/* Category Navigation */}
      <nav className="category-nav">
        <button
          className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          📚 All Topics
        </button>
        {Object.entries(interviewQuestions).map(([key, data]) => (
          <button
            key={key}
            className={`category-btn ${activeCategory === key ? 'active' : ''}`}
            onClick={() => setActiveCategory(key)}
            style={{ '--btn-color': data.color }}
          >
            {data.icon} {data.title}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeCategory === 'all' ? (
          Object.entries(filteredQuestions).map(([key, data]) => (
            data.questions.length > 0 && (
              <CategorySection
                key={key}
                category={key}
                data={data}
                expandedQuestions={expandedQuestions}
                toggleQuestion={toggleQuestion}
              />
            )
          ))
        ) : (
          filteredQuestions[activeCategory]?.questions.length > 0 && (
            <CategorySection
              category={activeCategory}
              data={filteredQuestions[activeCategory]}
              expandedQuestions={expandedQuestions}
              toggleQuestion={toggleQuestion}
            />
          )
        )}
        
        {filteredCount === 0 && (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No questions found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>React Interview Questions - Components & Lifecycle</p>
        <p className="footer-tip">💡 Tip: Click on any question to reveal the answer!</p>
      </footer>
    </div>
  );
}

export default App;
