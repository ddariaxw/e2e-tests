import { PlaywrightTestConfig } from '@playwright/test'

const config: PlaywrightTestConfig = {
    timeout: 60000,
    retries: 0,
    use: {
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        headless: false, 
        viewport: { width: 1280, height: 720},
        actionTimeout: 15000, 
        ignoreHTTPSErrors: true,
        video: "retain-on-failure",
        screenshot: "only-on-failure",
        locale: "uk-UA", 
    },
    projects: [
    {
     name: "Chromium",
     use: { browserName: "chromium"},
    },
    { 
     name: "Firefox", 
     use:{ browserName: 'firefox'},
    },
    { 
     name: "Webkit",
     use: { browserName: "webkit" },
    },
   ],     
 }

 export default config
