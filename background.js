// Initialize rules on service worker startup
initializeRules();

// Listen for storage changes and update blocking rules
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.blockedSites) {
    const sites = changes.blockedSites.newValue || [];
    updateBlockedSites(sites);
  }
});

// Initialize blocking rules when extension is installed or updated
chrome.runtime.onInstalled.addListener((details) => {
  initializeRules();
});

// Initialize blocking rules when browser starts
chrome.runtime.onStartup.addListener(() => {
  initializeRules();
});

// Load and apply blocking rules
function initializeRules() {
  chrome.storage.sync.get(['blockedSites'], (data) => {
    const sites = data.blockedSites || [];
    updateBlockedSites(sites);
  });
}

// Update the blocking rules
function updateBlockedSites(sites) {
  // First, get all existing dynamic rules to remove them
  chrome.declarativeNetRequest.getDynamicRules((existingRules) => {
    const existingRuleIds = existingRules.map(rule => rule.id);

    // Create new rules from the sites list
    // We need TWO rules per site: one for base domain and one for subdomains
    const rules = [];
    sites.forEach((site, index) => {
      // Rule for subdomains (www.site.com, any.site.com)
      rules.push({
        id: (index * 2) + 1,
        priority: 1,
        action: {
          type: 'redirect',
          redirect: {
            extensionPath: '/meditate.html'
          }
        },
        condition: {
          urlFilter: `*://*.${site}/*`,
          resourceTypes: ['main_frame']
        }
      });

      // Rule for base domain (site.com)
      rules.push({
        id: (index * 2) + 2,
        priority: 1,
        action: {
          type: 'redirect',
          redirect: {
            extensionPath: '/meditate.html'
          }
        },
        condition: {
          urlFilter: `*://${site}/*`,
          resourceTypes: ['main_frame']
        }
      });
    });

    // Update rules: remove all old rules and add new ones
    chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: existingRuleIds,
      addRules: rules
    });
  });
}

