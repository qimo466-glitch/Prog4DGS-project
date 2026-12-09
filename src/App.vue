<script>
import Header from './components/Header.vue'
import Main from './components/Main.vue'
import Footer from './components/Footer.vue'

export default {
  components: {
    Header,
    Main,
    Footer,
  }
}
</script>

<template>
  <div id="top">
    <el-container>
      <el-header><Header /></el-header>
      <el-main><Main /></el-main>
      <el-footer><Footer /></el-footer>
    </el-container>

    <el-backtop :right="36" :bottom="64" />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background-color: #ffffff;
  color: #1f2937;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

h1 {
  font-family: "MyFont", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0.5px;
  font-size: 30px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 12px 0;
  text-align: center;
}

h2, h3, h4, h5, h6 {
  font-family: "MyFont", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #111827;
  letter-spacing: 0.3px;
}

.section-block {
  scroll-margin-top: 72px;
  padding: 12px 0;
}

.section-subtitle {
  text-align: center;
  color: #6b7280;
  font-size: 15px;
  margin: 0 auto 22px auto;
  max-width: 780px;
  line-height: 1.6;
}

.el-header {
  padding: 0;
}

.el-main {
  padding: 0 16px 24px 16px;
}

.el-footer {
  padding: 0;
  height: auto;
}

p, li {
  font-size: 15.5px;
  line-height: 1.75;
  color: #374151;
}

code {
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  border-radius: 4px;
  padding: 2px 6px;
  background: #f3f4f6;
  color: #111827;
  font-size: 0.9em;
}

pre {
  border-radius: 8px;
  padding: 14px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  line-height: 1.5;
}

pre:not(pre[id=bibtex]) {
  overflow-x: auto;
}

pre code {
  font-size: 14px;
  color: #1e293b;
  border: none;
  background: transparent;
  padding: 0;
}

blockquote {
  border-left: 4px solid #2563eb;
  padding: 10px 18px;
  margin: 12px 0;
  background: #f8fafc;
  border-radius: 0 6px 6px 0;
}

a {
  color: #2563eb;
  text-decoration: none;
}

a:hover {
  color: #1d4ed8;
}

.figure-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
}

.figure-img {
  width: 100%;
  display: block;
  border-radius: 8px;
}

.figure-caption {
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.6;
  color: #4b5563;
  text-align: justify;
}

.katex-display {
  overflow-x: auto;
  overflow-y: hidden;
  padding: 4px 0;
}
</style>
