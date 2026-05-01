/* =======================================================
   script.js  –  CodeHub Learning Platform
   All bugs fixed:
   1. safeParseJSON defined BEFORE it is used
   2. Duplicate id="codeEditor" / "outputFrame" resolved
      by reading from contentArea at runtime (querySelector)
   3. Sidebar toggle uses .open class consistently
   4. js-async code-block shows correct function keyword
   5. output-details appended correctly, outputText found
   ======================================================= */

// ─── Helpers ────────────────────────────────────────────

// BUG FIX #1: safeParseJSON defined at the top so it is
// available before completedTopics / bookmarkedTopics are
// initialised (they used it on lines that came earlier).
function safeParseJSON(value) {
    try {
        return JSON.parse(value);
    } catch (e) {
        return null;
    }
}

// ─── Tutorial Content ────────────────────────────────────
const tutorialContent = {
    'html-intro': {
        title: 'HTML Introduction',
        subtitle: 'Learn the basics of HTML - the foundation of web development',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>Welcome to HTML learning!</p>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>What is HTML?</h2>
                <p>HTML stands for HyperText Markup Language. It is the standard markup language for creating web pages and web applications. HTML describes the structure of a web page semantically and originally included cues for the appearance of the document.</p>
                <p>HTML elements are the building blocks of HTML pages. With HTML constructs, images and other objects such as interactive forms may be embedded into the rendered page.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;!DOCTYPE</span> <span class="code-string">html</span><span class="code-keyword">&gt;</span>
<span class="code-keyword">&lt;html&gt;</span>
  <span class="code-keyword">&lt;head&gt;</span>
    <span class="code-keyword">&lt;title&gt;</span>My First Page<span class="code-keyword">&lt;/title&gt;</span>
  <span class="code-keyword">&lt;/head&gt;</span>
  <span class="code-keyword">&lt;body&gt;</span>
    <span class="code-keyword">&lt;h1&gt;</span>Welcome to HTML!<span class="code-keyword">&lt;/h1&gt;</span>
    <span class="code-keyword">&lt;p&gt;</span>This is a paragraph.<span class="code-keyword">&lt;/p&gt;</span>
  <span class="code-keyword">&lt;/body&gt;</span>
<span class="code-keyword">&lt;/html&gt;</span></code></pre>
                </div>
                <h2>Why Learn HTML?</h2>
                <ul style="line-height:2;margin-left:30px">
                    <li>Foundation of all websites</li>
                    <li>Easy to learn and understand</li>
                    <li>Works seamlessly with CSS and JavaScript</li>
                    <li>Required for front-end development</li>
                </ul>
            </div>
            <div class="quiz-container">
                <div class="quiz-question">Quiz: What does HTML stand for?</div>
                <ul class="quiz-options" id="quizOptions">
                    <li class="quiz-option" onclick="selectQuizOption(this, false)">A) Hyper Text Markdown Language</li>
                    <li class="quiz-option" onclick="selectQuizOption(this, true)">B) HyperText Markup Language</li>
                    <li class="quiz-option" onclick="selectQuizOption(this, false)">C) High Tech Modern Language</li>
                    <li class="quiz-option" onclick="selectQuizOption(this, false)">D) Home Tool Markup Language</li>
                </ul>
                <button class="submit-quiz-btn" onclick="submitQuiz()">Submit Answer</button>
            </div>`
    },
    'html-basics': {
        title: 'HTML Basics',
        subtitle: 'Understanding HTML elements, tags, and attributes',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Main Heading</h1>
    <h2>Subheading</h2>
    <p>This is a paragraph with <strong>bold</strong> text.</p>
    <a href="https://example.com">Click here</a>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>HTML Elements and Tags</h2>
                <p>HTML elements are defined by tags. A tag is a keyword surrounded by angle brackets. Most HTML elements have an opening tag and a closing tag.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;tagname&gt;</span>Content goes here<span class="code-keyword">&lt;/tagname&gt;</span>

<span class="code-comment">// Examples:</span>
<span class="code-keyword">&lt;h1&gt;</span>This is a heading<span class="code-keyword">&lt;/h1&gt;</span>
<span class="code-keyword">&lt;p&gt;</span>This is a paragraph<span class="code-keyword">&lt;/p&gt;</span>
<span class="code-keyword">&lt;a</span> <span class="code-string">href="url"</span><span class="code-keyword">&gt;</span>This is a link<span class="code-keyword">&lt;/a&gt;</span></code></pre>
                </div>
                <h2>Common HTML Tags</h2>
                <ul style="line-height:2;margin-left:30px">
                    <li><strong>&lt;h1&gt; to &lt;h6&gt;</strong> - Headings</li>
                    <li><strong>&lt;p&gt;</strong> - Paragraphs</li>
                    <li><strong>&lt;a&gt;</strong> - Links</li>
                    <li><strong>&lt;img&gt;</strong> - Images</li>
                    <li><strong>&lt;div&gt;</strong> - Division / Container</li>
                    <li><strong>&lt;span&gt;</strong> - Inline container</li>
                </ul>
            </div>`
    },
    'html-tags': {
        title: 'HTML Tags',
        subtitle: 'Learn common HTML tags and how to structure page content',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>HTML Tags Example</h1>
    <p>Learn tags by building this small section.</p>
    <ul>
        <li>First item</li>
        <li>Second item</li>
    </ul>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>Common HTML Tags</h2>
                <p>HTML tags define the elements on a page. Tags are wrapped in angle brackets and usually come in pairs.</p>
                <ul style="line-height:2;margin-left:30px">
                    <li><strong>&lt;h1&gt; ... &lt;/h1&gt;</strong> - Main heading</li>
                    <li><strong>&lt;p&gt;</strong> - Paragraph</li>
                    <li><strong>&lt;a&gt;</strong> - Hyperlink</li>
                    <li><strong>&lt;img&gt;</strong> - Image</li>
                    <li><strong>&lt;ul&gt;</strong> / <strong>&lt;li&gt;</strong> - Lists</li>
                    <li><strong>&lt;div&gt;</strong> - Section container</li>
                </ul>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;h1&gt;</span>Welcome to HTML<span class="code-keyword">&lt;/h1&gt;</span>
<span class="code-keyword">&lt;p&gt;</span>Paragraph with a <span class="code-keyword">&lt;a</span> <span class="code-string">href="#"</span><span class="code-keyword">&gt;</span>link<span class="code-keyword">&lt;/a&gt;</span>.<span class="code-keyword">&lt;/p&gt;</span>
<span class="code-keyword">&lt;ul&gt;</span>
  <span class="code-keyword">&lt;li&gt;</span>First item<span class="code-keyword">&lt;/li&gt;</span>
  <span class="code-keyword">&lt;li&gt;</span>Second item<span class="code-keyword">&lt;/li&gt;</span>
<span class="code-keyword">&lt;/ul&gt;</span></code></pre>
                </div>
            </div>`
    },
    'html-forms': {
        title: 'HTML Forms',
        subtitle: 'Build user forms to collect data and interact with visitors',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Contact Us</h1>
    <form action="#">
        <label for="name">Name:</label><br>
        <input type="text" id="name" name="name"><br><br>
        <label for="email">Email:</label><br>
        <input type="email" id="email" name="email"><br><br>
        <button type="submit">Submit</button>
    </form>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>HTML Forms</h2>
                <p>Forms allow users to enter information, submit data, and interact with the page.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;form</span> <span class="code-string">action="#"</span><span class="code-keyword">&gt;</span>
  <span class="code-keyword">&lt;label</span> <span class="code-string">for="name"</span><span class="code-keyword">&gt;</span>Name:<span class="code-keyword">&lt;/label&gt;</span>
  <span class="code-keyword">&lt;input</span> <span class="code-string">type="text" id="name" name="name"</span><span class="code-keyword">&gt;</span>
  <span class="code-keyword">&lt;button</span> <span class="code-string">type="submit"</span><span class="code-keyword">&gt;</span>Send<span class="code-keyword">&lt;/button&gt;</span>
<span class="code-keyword">&lt;/form&gt;</span></code></pre>
                </div>
            </div>`
    },
    'html-semantic': {
        title: 'Semantic HTML',
        subtitle: 'Use semantic elements for accessible, well-structured pages',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <header>
        <h1>Welcome to Semantic HTML</h1>
        <nav>
            <a href="#">Home</a> |
            <a href="#">About</a>
        </nav>
    </header>
    <main>
        <article>
            <h2>Article Title</h2>
            <p>Semantic structure helps search engines and screen readers.</p>
        </article>
    </main>
    <footer>
        <p>&copy; 2026 CodeHub</p>
    </footer>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>Semantic HTML</h2>
                <p>Semantic elements describe their meaning to browsers and developers. They improve accessibility and search engine understanding.</p>
                <ul style="line-height:2;margin-left:30px">
                    <li><strong>&lt;header&gt;</strong> - Page header or section header</li>
                    <li><strong>&lt;nav&gt;</strong> - Navigation links</li>
                    <li><strong>&lt;main&gt;</strong> - Main page content</li>
                    <li><strong>&lt;article&gt;</strong> - Self-contained article</li>
                    <li><strong>&lt;section&gt;</strong> - Thematic grouping</li>
                    <li><strong>&lt;footer&gt;</strong> - Page footer</li>
                </ul>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;header&gt;</span>
  <span class="code-keyword">&lt;h1&gt;</span>Page Title<span class="code-keyword">&lt;/h1&gt;</span>
<span class="code-keyword">&lt;/header&gt;</span>
<span class="code-keyword">&lt;main&gt;</span>
  <span class="code-keyword">&lt;article&gt;</span>
    <span class="code-keyword">&lt;h2&gt;</span>Article<span class="code-keyword">&lt;/h2&gt;</span>
    <span class="code-keyword">&lt;p&gt;</span>Semantic content.<span class="code-keyword">&lt;/p&gt;</span>
  <span class="code-keyword">&lt;/article&gt;</span>
<span class="code-keyword">&lt;/main&gt;</span></code></pre>
                </div>
            </div>`
    },
    'html-media': {
        title: 'HTML Media',
        subtitle: 'Embed images, audio, and video in your pages',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Media Examples</h1>
    <img src="https://via.placeholder.com/400x200" alt="Placeholder image">
    <p>Below is a sample audio clip:</p>
    <audio controls>
        <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg">
        Your browser does not support audio.
    </audio>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>HTML Media</h2>
                <p>Media elements let you embed images, audio, and video directly into HTML pages.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;img</span> <span class="code-string">src="image.jpg" alt="Sample image"</span><span class="code-keyword">&gt;</span>
<span class="code-keyword">&lt;audio</span> <span class="code-string">controls</span><span class="code-keyword">&gt;</span>
  <span class="code-keyword">&lt;source</span> <span class="code-string">src="audio.mp3" type="audio/mpeg"</span><span class="code-keyword">&gt;</span>
<span class="code-keyword">&lt;/audio&gt;</span>
<span class="code-keyword">&lt;video</span> <span class="code-string">controls width="480"</span><span class="code-keyword">&gt;</span>
  <span class="code-keyword">&lt;source</span> <span class="code-string">src="video.mp4" type="video/mp4"</span><span class="code-keyword">&gt;</span>
<span class="code-keyword">&lt;/video&gt;</span></code></pre>
                </div>
            </div>`
    },
    'html-accessibility': {
        title: 'HTML Accessibility',
        subtitle: 'Make your web pages usable for everyone',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Accessible Form</h1>
    <form>
        <label for="email">Email address:</label><br>
        <input type="email" id="email" name="email" aria-describedby="emailHelp"><br>
        <small id="emailHelp">We'll never share your email.</small><br><br>
        <button type="submit">Send</button>
    </form>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>Accessibility</h2>
                <p>Good HTML makes your site accessible to people using screen readers and keyboard navigation.</p>
                <ul style="line-height:2;margin-left:30px">
                    <li>Use <strong>alt</strong> text for images</li>
                    <li>Add <strong>labels</strong> for form fields</li>
                    <li>Use semantic elements for structure</li>
                    <li>Use ARIA only when needed</li>
                </ul>
                <div class="code-block">
                    <pre><code><span class="code-keyword">&lt;label</span> <span class="code-string">for="email"</span><span class="code-keyword">&gt;</span>Email:<span class="code-keyword">&lt;/label&gt;</span>
<span class="code-keyword">&lt;input</span> <span class="code-string">type="email" id="email" aria-describedby="help"</span><span class="code-keyword">&gt;</span>
<span class="code-keyword">&lt;img</span> <span class="code-string">src="logo.png" alt="Company logo"</span><span class="code-keyword">&gt;</span></code></pre>
                </div>
            </div>`
    },

    /* ── CSS ── */
    'css-intro': {
        title: 'CSS Introduction',
        subtitle: 'Style your web pages with Cascading Style Sheets',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        h1 { color: purple; }
        p  { color: navy; font-size: 18px; }
        .highlight { background: yellow; }
    </style>
</head>
<body>
    <h1>Styled Heading</h1>
    <p>This is a <span class="highlight">highlighted</span> paragraph.</p>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>What is CSS?</h2>
                <p>CSS (Cascading Style Sheets) controls colors, fonts, spacing, positioning, and much more.</p>
                <div class="code-block">
                    <pre><code><span class="code-comment">/* CSS Syntax */</span>
<span class="code-function">selector</span> {
    <span class="code-keyword">property</span>: <span class="code-string">value</span>;
}

<span class="code-comment">/* Example */</span>
<span class="code-function">h1</span> {
    <span class="code-keyword">color</span>: <span class="code-string">blue</span>;
    <span class="code-keyword">font-size</span>: <span class="code-string">24px</span>;
}</code></pre>
                </div>
                <h2>CSS Integration Methods</h2>
                <ul style="line-height:2;margin-left:30px">
                    <li><strong>Inline CSS</strong> – Using style attribute</li>
                    <li><strong>Internal CSS</strong> – Using &lt;style&gt; tag</li>
                    <li><strong>External CSS</strong> – Linking a .css file</li>
                </ul>
            </div>`
    },
    'css-selectors': {
        title: 'CSS Selectors',
        subtitle: 'Target the elements you want to style with precision',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        h1 { color: teal; }
        .highlight { background: yellow; }
        #main { padding: 20px; border: 1px solid #ccc; }
    </style>
</head>
<body>
    <div id="main">
        <h1>CSS Selectors</h1>
        <p class="highlight">This text is highlighted.</p>
    </div>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>CSS Selectors</h2>
                <p>Selectors choose which HTML elements to style. Common selector types include element, class, and ID selectors.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">h1</span> { <span class="code-keyword">color</span>: <span class="code-string">blue</span>; }

<span class="code-function">.highlight</span> { <span class="code-keyword">background</span>: <span class="code-string">yellow</span>; }

<span class="code-function">#main</span> { <span class="code-keyword">padding</span>: <span class="code-string">20px</span>; }</code></pre>
                </div>
            </div>`
    },
    'css-flexbox': {
        title: 'CSS Flexbox',
        subtitle: 'Build flexible layouts with a modern CSS layout system',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        .container { display: flex; gap: 15px; }
        .item { flex: 1; padding: 20px; background: #e0f7fa; }
    </style>
</head>
<body>
    <div class="container">
        <div class="item">Box 1</div>
        <div class="item">Box 2</div>
        <div class="item">Box 3</div>
    </div>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>CSS Flexbox</h2>
                <p>Flexbox makes it easy to align items inside a container and distribute space.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">.container</span> {
    <span class="code-keyword">display</span>: <span class="code-string">flex</span>;
    <span class="code-keyword">gap</span>: <span class="code-string">15px</span>;
}
<span class="code-function">.item</span> {
    <span class="code-keyword">flex</span>: <span class="code-string">1</span>;
    <span class="code-keyword">padding</span>: <span class="code-string">20px</span>;
}</code></pre>
                </div>
            </div>`
    },
    'css-grid': {
        title: 'CSS Grid',
        subtitle: 'Create responsive two-dimensional layouts with grid',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
        .grid-item { padding: 20px; background: #dfe6e9; }
    </style>
</head>
<body>
    <div class="grid">
        <div class="grid-item">Item 1</div>
        <div class="grid-item">Item 2</div>
        <div class="grid-item">Item 3</div>
    </div>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>CSS Grid</h2>
                <p>Grid allows you to create rows and columns and place items precisely.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">.grid</span> {
    <span class="code-keyword">display</span>: <span class="code-string">grid</span>;
    <span class="code-keyword">grid-template-columns</span>: <span class="code-string">repeat(3, 1fr)</span>;
    <span class="code-keyword">gap</span>: <span class="code-string">15px</span>;
}</code></pre>
                </div>
            </div>`
    },
    'css-responsive': {
        title: 'Responsive CSS',
        subtitle: 'Build layouts that work on phones, tablets, and desktops',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        .container { max-width: 800px; margin: 0 auto; padding: 20px; background: #f5f6fa; }
        @media (max-width: 600px) {
            .container { padding: 10px; background: #e9ecef; }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Responsive CSS</h1>
        <p>Resize the browser to see the responsive layout.</p>
    </div>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>Responsive CSS</h2>
                <p>Responsive design uses fluid layouts and media queries so pages adapt to screen size.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">.container</span> {
    <span class="code-keyword">max-width</span>: <span class="code-string">1200px</span>;
    <span class="code-keyword">margin</span>: <span class="code-string">0 auto</span>;
}
<span class="code-function">@media</span> <span class="code-string">(max-width: 768px)</span> {
    <span class="code-function">.container</span> { <span class="code-keyword">padding</span>: <span class="code-string">0 20px</span>; }
}</code></pre>
                </div>
            </div>`
    },
    'css-transitions': {
        title: 'CSS Transitions',
        subtitle: 'Smoothly animate CSS property changes over time',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        .button { padding: 15px 30px; background: #667eea; color: white; border: none; border-radius: 10px; cursor: pointer; transition: background 0.3s ease; }
        .button:hover { background: #764ba2; }
    </style>
</head>
<body>
    <button class="button">Hover Me</button>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>CSS Transitions</h2>
                <p>Transitions animate property changes, such as hover effects and interactive states.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">.button</span> {
    <span class="code-keyword">background</span>: <span class="code-string">#667eea</span>;
    <span class="code-keyword">transition</span>: <span class="code-string">background 0.3s ease</span>;
}
<span class="code-function">.button:hover</span> {
    <span class="code-keyword">background</span>: <span class="code-string">#764ba2</span>;
}</code></pre>
                </div>
            </div>`
    },
    'css-animations': {
        title: 'CSS Animations',
        subtitle: 'Create looping and keyframe-based animations',
        editorCode: `<!DOCTYPE html>
<html>
<head>
    <style>
        @keyframes pulse { 0%{transform:scale(1)} 50%{transform:scale(1.1)} 100%{transform:scale(1)} }
        .box { width:120px;height:120px;background:#4facfe;margin:40px auto;animation:pulse 2s infinite ease-in-out;border-radius:20px; }
    </style>
</head>
<body>
    <div class="box"></div>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>CSS Animations</h2>
                <p>Animations use keyframes to animate elements continuously or in sequence.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">@keyframes</span> <span class="code-string">pulse</span> {
    <span class="code-keyword">0%</span>   { <span class="code-keyword">transform</span>: <span class="code-string">scale(1)</span>; }
    <span class="code-keyword">50%</span>  { <span class="code-keyword">transform</span>: <span class="code-string">scale(1.1)</span>; }
    <span class="code-keyword">100%</span> { <span class="code-keyword">transform</span>: <span class="code-string">scale(1)</span>; }
}
<span class="code-function">.box</span> {
    <span class="code-keyword">animation</span>: <span class="code-string">pulse 2s infinite ease-in-out</span>;
}</code></pre>
                </div>
            </div>`
    },

    /* ── JavaScript ── */
    'js-intro': {
        title: 'JavaScript Introduction',
        subtitle: 'Add interactivity to your web pages',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1 id="demo">JavaScript is Amazing!</h1>
    <button onclick="changeText()">Click Me</button>
    <script>
        function changeText() {
            document.getElementById("demo").innerHTML = "You clicked the button!";
            document.getElementById("demo").style.color = "purple";
        }
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>What is JavaScript?</h2>
                <p>JavaScript is a programming language that enables interactive web pages. It's an essential part of web applications alongside HTML and CSS.</p>
                <div class="code-block">
                    <pre><code><span class="code-comment">// JavaScript Example</span>
<span class="code-keyword">function</span> <span class="code-function">greet</span>() {
    <span class="code-keyword">let</span> message = <span class="code-string">"Hello, World!"</span>;
    <span class="code-function">alert</span>(message);
}
<span class="code-function">greet</span>();</code></pre>
                </div>
                <h2>JavaScript Can:</h2>
                <ul style="line-height:2;margin-left:30px">
                    <li>Change HTML content and attributes</li>
                    <li>Change CSS styles dynamically</li>
                    <li>Validate forms and user input</li>
                    <li>Create interactive features</li>
                    <li>Handle events (clicks, hovers, etc.)</li>
                </ul>
            </div>`
    },
    'js-variables': {
        title: 'JavaScript Variables',
        subtitle: 'Store and work with data using variables',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>JavaScript Variables</h1>
    <script>
        let name = "Alex";
        const age = 25;
        document.write(\`<p>Hello \${name}, you are \${age} years old.</p>\`);
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>JavaScript Variables</h2>
                <p>Variables hold values like text, numbers, and more. Use <strong>let</strong>, <strong>const</strong>, or <strong>var</strong>.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">let</span>   name     = <span class="code-string">"Alex"</span>;
<span class="code-keyword">const</span> age      = <span class="code-string">25</span>;
<span class="code-keyword">var</span>   greeting = <span class="code-string">"Hello"</span>;</code></pre>
                </div>
            </div>`
    },
    'js-functions': {
        title: 'JavaScript Functions',
        subtitle: 'Create reusable code with functions',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>JavaScript Functions</h1>
    <script>
        function sayHello(name) {
            return \`Hello, \${name}!\`;
        }
        document.write(\`<p>\${sayHello('Alice')}</p>\`);
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>JavaScript Functions</h2>
                <p>Functions bundle code that can be executed later. They make your code reusable and easier to manage.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">function</span> <span class="code-function">sayHello</span>(<span class="code-keyword">name</span>) {
    <span class="code-keyword">return</span> <span class="code-string">\`Hello, \${name}!\`</span>;
}
<span class="code-function">sayHello</span>(<span class="code-string">'Alice'</span>);</code></pre>
                </div>
            </div>`
    },
    'js-events': {
        title: 'JavaScript Events',
        subtitle: 'React to clicks and user actions with event handlers',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Event Example</h1>
    <button id="btn">Click Me</button>
    <p id="message"></p>
    <script>
        document.getElementById('btn').addEventListener('click', function() {
            document.getElementById('message').innerText = 'Button clicked!';
        });
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>JavaScript Events</h2>
                <p>Events let your page respond to user actions, like clicks and input changes.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">document</span>.getElementById(<span class="code-string">'btn'</span>)
    .addEventListener(<span class="code-string">'click'</span>, <span class="code-keyword">function</span>() {
        <span class="code-function">alert</span>(<span class="code-string">'Button clicked!'</span>);
    });</code></pre>
                </div>
            </div>`
    },
    'js-dom': {
        title: 'DOM Manipulation',
        subtitle: 'Use JavaScript to change page content and structure',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1 id="title">DOM Example</h1>
    <button id="changeBtn">Change Title</button>
    <script>
        document.getElementById('changeBtn').addEventListener('click', function() {
            document.getElementById('title').innerText = 'Title Changed!';
            document.getElementById('title').style.color = 'teal';
        });
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>DOM Manipulation</h2>
                <p>The DOM (Document Object Model) is a tree of HTML elements. JavaScript can read and change this tree in real time.</p>
                <div class="code-block">
                    <pre><code><span class="code-function">document</span>.<span class="code-function">getElementById</span>(<span class="code-string">'title'</span>).<span class="code-keyword">innerText</span> = <span class="code-string">'New Title'</span>;</code></pre>
                </div>
            </div>`
    },
    'js-objects': {
        title: 'JavaScript Objects',
        subtitle: 'Organize data with objects and work with properties',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Object Example</h1>
    <script>
        const user = { name: 'Ava', age: 28, role: 'Developer' };
        document.write(\`<p>Name: \${user.name}</p><p>Age: \${user.age}</p><p>Role: \${user.role}</p>\`);
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>JavaScript Objects</h2>
                <p>Objects store related data in key/value pairs. They are one of the most important data structures in JavaScript.</p>
                <div class="code-block">
                    <pre><code><span class="code-keyword">const</span> user = {
    <span class="code-keyword">name</span>: <span class="code-string">'Ava'</span>,
    <span class="code-keyword">age</span>:  <span class="code-string">28</span>,
    <span class="code-keyword">role</span>: <span class="code-string">'Developer'</span>
};
<span class="code-function">console</span>.<span class="code-function">log</span>(user.name);</code></pre>
                </div>
            </div>`
    },
    'js-async': {
        title: 'Async JavaScript',
        subtitle: 'Handle asynchronous tasks using promises and async/await',
        editorCode: `<!DOCTYPE html>
<html>
<body>
    <h1>Async Example</h1>
    <div id="result"></div>
    <script>
        async function fetchData() {
            try {
                const res  = await fetch('https://jsonplaceholder.typicode.com/todos/1');
                const data = await res.json();
                document.getElementById('result').innerText = 'Fetched: ' + data.title;
            } catch (err) {
                document.getElementById('result').innerText = 'Error fetching data';
            }
        }
        fetchData();
    <\/script>
</body>
</html>`,
        content: `
            <div class="content-section">
                <h2>Async JavaScript</h2>
                <p>JavaScript can run tasks asynchronously. Promises and async/await help manage code that runs later.</p>
                <!-- BUG FIX #4: added missing "function" keyword -->
                <div class="code-block">
                    <pre><code><span class="code-keyword">async</span> <span class="code-keyword">function</span> <span class="code-function">fetchData</span>() {
    <span class="code-keyword">try</span> {
        <span class="code-keyword">const</span> res  = <span class="code-keyword">await</span> <span class="code-function">fetch</span>(<span class="code-string">'https://api.example.com/data'</span>);
        <span class="code-keyword">const</span> data = <span class="code-keyword">await</span> res.<span class="code-function">json</span>();
        <span class="code-function">console</span>.<span class="code-function">log</span>(data);
    } <span class="code-keyword">catch</span> (error) {
        <span class="code-function">console</span>.<span class="code-function">error</span>(error);
    }
}</code></pre>
                </div>
            </div>`
    }
};

// ─── State (uses safeParseJSON which is now defined above) ───
let currentTopic      = 'html-intro';
let completedTopics   = safeParseJSON(localStorage.getItem('completedTopics'))   || [];
let bookmarkedTopics  = safeParseJSON(localStorage.getItem('bookmarkedTopics'))  || [];

const topicOrder = [
    'html-intro','html-basics','html-tags','html-forms','html-semantic',
    'html-media','html-accessibility',
    'css-intro','css-selectors','css-flexbox','css-grid',
    'css-responsive','css-transitions','css-animations',
    'js-intro','js-variables','js-functions','js-events',
    'js-dom','js-objects','js-async'
];

// ─── Initialise ──────────────────────────────────────────
window.addEventListener('DOMContentLoaded', function () {
    try {
        document.getElementById('loader').classList.add('hidden');

        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            document.getElementById('themeToggle').textContent = '☀️ Light Mode';
        }

        loadContent(currentTopic);
        updateProgress();
        loadBookmarks();
    } catch (err) {
        showAppError(err.message || 'Startup error');
        console.error(err);
    }
});

// ─── Global error handlers ───────────────────────────────
window.addEventListener('error', function (e) {
    showAppError(e.message || 'An unexpected error occurred.');
});
window.addEventListener('unhandledrejection', function (e) {
    showAppError((e.reason && e.reason.message) || 'An unhandled promise rejection occurred.');
});

function showAppError(message) {
    let banner = document.getElementById('appErrorBanner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'appErrorBanner';
        Object.assign(banner.style, {
            position: 'fixed', top: '0', left: '0', right: '0',
            padding: '18px 24px', background: '#ff4d4f',
            color: 'white', fontWeight: '700', zIndex: '10001'
        });
        document.body.appendChild(banner);
    }
    banner.textContent = 'Error: ' + message;
}

// ─── Theme Toggle ────────────────────────────────────────
document.getElementById('themeToggle').addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    this.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ─── Menu Toggle (mobile) ────────────────────────────────
// BUG FIX #3: consistently uses .open class for mobile sidebar
document.getElementById('menuToggle').addEventListener('click', function () {
    document.getElementById('sidebar').classList.toggle('open');
});

// ─── Search ──────────────────────────────────────────────
document.getElementById('searchInput').addEventListener('input', function (e) {
    const term = e.target.value.toLowerCase();
    document.querySelectorAll('.topic-item').forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(term) ? 'flex' : 'none';
    });
});

// ─── Category collapse ───────────────────────────────────
function toggleCategory(element) {
    element.parentElement.classList.toggle('collapsed');
}

// ─── Load Content ────────────────────────────────────────
// BUG FIX #2: each topic now stores its editorCode separately.
// The editor textarea and iframe use unique IDs per call
// so there are no duplicate IDs in the DOM.
function loadContent(topicId) {
    const topic = tutorialContent[topicId] || tutorialContent['html-intro'];
    currentTopic = topicId;

    document.getElementById('contentTitle').textContent = topic.title;

    // Unique IDs for this render so no duplicate id= attributes exist
    const editorId = 'codeEditor_' + topicId;
    const frameId  = 'outputFrame_' + topicId;

    document.getElementById('contentArea').innerHTML =
        topic.content +
        `<div class="code-editor-container">
            <div class="editor-header">
                <div class="editor-title">✨ Try It Yourself</div>
                <button class="run-btn" onclick="runCode('${editorId}','${frameId}', event)">▶ Run Code</button>
            </div>
            <textarea class="code-textarea" id="${editorId}">${escapeHtml(topic.editorCode || '')}</textarea>
            <div class="output-container">
                <iframe class="output-iframe" id="${frameId}"></iframe>
            </div>
        </div>
        <div class="output-details" id="outputDetails_${topicId}">
            <div class="output-label">Full Output HTML</div>
            <pre class="output-text" id="outputText_${topicId}"></pre>
        </div>`;

    typeText(topic.subtitle, 'typingText');

    document.querySelectorAll('.topic-item').forEach(item => {
        item.classList.toggle('active', item.dataset.topic === topicId);
    });

    updateNavButtons();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Auto-run the starter code so the output panel is never blank on load
    runCode(editorId, frameId, null);
}

// HTML-escape helper so code samples render correctly in textarea
function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// ─── Typing Effect ───────────────────────────────────────
function typeText(text, elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.textContent = '';
    let i = 0;
    (function type() {
        if (i < text.length) {
            el.textContent += text.charAt(i++);
            setTimeout(type, 50);
        }
    })();
}

// ─── Topic Click Handler ─────────────────────────────────
document.querySelectorAll('.topic-item').forEach(item => {
    item.addEventListener('click', function (e) {
        if (e.target.classList.contains('bookmark-btn')) return;

        const topicId = this.dataset.topic;
        loadContent(topicId);

        if (!completedTopics.includes(topicId)) {
            completedTopics.push(topicId);
            localStorage.setItem('completedTopics', JSON.stringify(completedTopics));
            this.classList.add('completed');
            updateProgress();
        }

        // Close sidebar on mobile
        if (window.innerWidth <= 768) {
            document.getElementById('sidebar').classList.remove('open');
        }
    });
});

// ─── Bookmark Toggle ─────────────────────────────────────
function toggleBookmark(event, topicId) {
    event.stopPropagation();
    const btn = event.target;

    if (bookmarkedTopics.includes(topicId)) {
        bookmarkedTopics = bookmarkedTopics.filter(id => id !== topicId);
        btn.textContent = '☆';
        btn.classList.remove('bookmarked');
    } else {
        bookmarkedTopics.push(topicId);
        btn.textContent = '★';
        btn.classList.add('bookmarked');
    }
    localStorage.setItem('bookmarkedTopics', JSON.stringify(bookmarkedTopics));
}

function loadBookmarks() {
    bookmarkedTopics.forEach(topicId => {
        const item = document.querySelector(`[data-topic="${topicId}"]`);
        if (item) {
            const btn = item.querySelector('.bookmark-btn');
            if (btn) { btn.textContent = '★'; btn.classList.add('bookmarked'); }
        }
    });
    completedTopics.forEach(topicId => {
        const item = document.querySelector(`[data-topic="${topicId}"]`);
        if (item) item.classList.add('completed');
    });
}

// ─── Progress Bar ────────────────────────────────────────
function updateProgress() {
    const pct = (completedTopics.length / topicOrder.length) * 100;
    document.getElementById('progressBar').style.width = pct + '%';
}

// ─── Navigation ──────────────────────────────────────────
function navigateTopic(direction) {
    const idx = topicOrder.indexOf(currentTopic);
    const newIdx = idx + direction;
    if (newIdx >= 0 && newIdx < topicOrder.length) {
        loadContent(topicOrder[newIdx]);
    }
}

function updateNavButtons() {
    const idx = topicOrder.indexOf(currentTopic);
    document.getElementById('prevBtn').disabled = idx === 0;
    document.getElementById('nextBtn').disabled = idx === topicOrder.length - 1;
}

// ─── Code Runner ─────────────────────────────────────────
// BUG FIX: injects a guaranteed white background + black text
// into the iframe so output is always readable in dark mode.
function runCode(editorId, frameId, event) {
    const editor = document.getElementById(editorId);
    const iframe  = document.getElementById(frameId);
    if (!editor || !iframe) return;

    const userCode = editor.value;

    // Inject a <style> reset so the iframe output is always
    // white-background / dark-text, regardless of the parent
    // page's dark-mode setting.
    const whiteBaseStyle = `<style>
        html, body {
            background: #ffffff !important;
            color: #1a1a1a !important;
            font-family: Arial, sans-serif;
            margin: 8px;
        }
    </style>`;

    // Insert our base style right after <head> (or at the very
    // start if there is no <head> tag).
    let injectedCode;
    if (/<head(\s[^>]*)?>/i.test(userCode)) {
        injectedCode = userCode.replace(/(<head(\s[^>]*)?>)/i, '$1' + whiteBaseStyle);
    } else if (/<body(\s[^>]*)?>/i.test(userCode)) {
        injectedCode = userCode.replace(/(<body(\s[^>]*)?>)/i, '<head>' + whiteBaseStyle + '</head>$1');
    } else {
        injectedCode = whiteBaseStyle + userCode;
    }

    iframe.srcdoc = injectedCode;

    // Update the "Full Output HTML" panel with the original code
    const outputText = document.getElementById('outputText_' + currentTopic);
    if (outputText) outputText.textContent = userCode;

    if (event && event.target) {
        const btn = event.target;
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
    }
}

// ─── Quiz ────────────────────────────────────────────────
let selectedOption = null;

function selectQuizOption(element, isCorrect) {
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
    selectedOption = { element, isCorrect };
}

function submitQuiz() {
    if (!selectedOption) { alert('Please select an answer first!'); return; }

    if (selectedOption.isCorrect) {
        selectedOption.element.classList.add('correct');
        setTimeout(() => alert('🎉 Correct! Well done!'), 300);
    } else {
        selectedOption.element.classList.add('wrong');
        // Highlight the correct option (index 1 = option B)
        document.querySelectorAll('.quiz-option').forEach((opt, i) => {
            if (i === 1) opt.classList.add('correct');
        });
        setTimeout(() => alert('❌ Incorrect. The correct answer is highlighted.'), 300);
    }
}

// ─── Smooth Scroll ───────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});
