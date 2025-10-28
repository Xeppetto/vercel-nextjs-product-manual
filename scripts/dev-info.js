#!/usr/bin/env node

const { spawn } = require('child_process')

const port = process.env.PORT || '3033'

// Start Next.js dev server
const nextDev = spawn('npx', ['next', 'dev', '-p', port], {
  stdio: 'pipe',
  shell: true
})

let serverReady = false

nextDev.stdout.on('data', (data) => {
  const output = data.toString()
  process.stdout.write(output)

  // Check if server is ready
  if (output.includes('Ready in') && !serverReady) {
    serverReady = true
    // Add custom information after server is ready
    setTimeout(() => {
      console.log(`   - Search API: http://localhost:${port}/api/search-data`)
    }, 100)
  }
})

nextDev.stderr.on('data', (data) => {
  process.stderr.write(data)
})

nextDev.on('close', (code) => {
  process.exit(code)
})

// Handle Ctrl+C
process.on('SIGINT', () => {
  nextDev.kill('SIGINT')
})