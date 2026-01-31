// Utility function to validate domain
function isValidDomain(domain) {
  // Remove protocol if present
  domain = domain.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];

  // Basic domain validation regex
  const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?(\.[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?)*\.[a-zA-Z]{2,}$/;
  return domainRegex.test(domain);
}

// Utility function to clean domain input
function cleanDomain(domain) {
  return domain.replace(/^https?:\/\//, '')
               .replace(/^www\./, '')
               .split('/')[0]
               .toLowerCase()
               .trim();
}

// Show error message
function showError(message) {
  const errorEl = document.getElementById('errorMessage');
  errorEl.textContent = message;
  errorEl.style.display = 'block';
  setTimeout(() => {
    errorEl.style.display = 'none';
  }, 3000);
}

// Add site button click handler
document.getElementById('addSite').addEventListener('click', () => {
  const input = document.getElementById('siteInput');
  const rawSite = input.value.trim();

  if (!rawSite) {
    showError('Please enter a domain name');
    return;
  }

  const site = cleanDomain(rawSite);

  if (!isValidDomain(site)) {
    showError('Please enter a valid domain (e.g., facebook.com)');
    return;
  }

  chrome.storage.sync.get(['blockedSites'], (data) => {
    const blockedSites = data.blockedSites || [];

    if (blockedSites.includes(site)) {
      showError('This site is already blocked');
      input.value = '';
      return;
    }

    blockedSites.push(site);

    chrome.storage.sync.set({ blockedSites }, () => {
      renderSiteList(blockedSites);
      input.value = '';
      input.focus();
    });
  });
});

// Allow Enter key to add site
document.getElementById('siteInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('addSite').click();
  }
});

// Render the site list
function renderSiteList(sites) {
  const siteList = document.getElementById('siteList');
  const siteCount = document.getElementById('siteCount');

  siteCount.textContent = sites.length;

  if (sites.length === 0) {
    siteList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">•</div>
        <div>No sites blocked yet</div>
        <div style="font-size: 11px; margin-top: 5px;">Add a site above to get started</div>
      </div>
    `;
    return;
  }

  siteList.innerHTML = sites.map(site => `
    <li>
      <span class="site-name">${escapeHtml(site)}</span>
      <button class="btn-remove" data-site="${escapeHtml(site)}">Remove</button>
    </li>
  `).join('');

  // Attach event listeners to remove buttons
  document.querySelectorAll('.btn-remove').forEach(button => {
    button.addEventListener('click', () => {
      const site = button.getAttribute('data-site');
      removeSite(site);
    });
  });
}

// Remove a site from the blocked list
function removeSite(site) {
  chrome.storage.sync.get(['blockedSites'], (data) => {
    const blockedSites = data.blockedSites.filter(s => s !== site);
    chrome.storage.sync.set({ blockedSites }, () => {
      renderSiteList(blockedSites);
    });
  });
}

// Export blocked sites
document.getElementById('exportBtn').addEventListener('click', () => {
  chrome.storage.sync.get(['blockedSites'], (data) => {
    const blockedSites = data.blockedSites || [];
    const exportData = {
      version: '2.0',
      exportDate: new Date().toISOString(),
      sites: blockedSites
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `focus-guard-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });
});

// Import blocked sites
document.getElementById('importBtn').addEventListener('click', () => {
  document.getElementById('importFile').click();
});

document.getElementById('importFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result);

      // Validate import data
      if (!data.sites || !Array.isArray(data.sites)) {
        showError('Invalid import file format');
        return;
      }

      // Validate and clean imported domains
      const validSites = data.sites
        .map(site => cleanDomain(site))
        .filter(site => isValidDomain(site));

      if (validSites.length === 0) {
        showError('No valid domains found in import file');
        return;
      }

      chrome.storage.sync.get(['blockedSites'], (existingData) => {
        const existingSites = existingData.blockedSites || [];
        // Merge and deduplicate
        const mergedSites = [...new Set([...existingSites, ...validSites])];

        chrome.storage.sync.set({ blockedSites: mergedSites }, () => {
          renderSiteList(mergedSites);
          showError(`Successfully imported ${validSites.length} sites`);
        });
      });
    } catch (error) {
      showError('Error reading import file');
    }
  };
  reader.readAsText(file);

  // Reset file input
  e.target.value = '';
});

// Clear all blocked sites
document.getElementById('clearAllBtn').addEventListener('click', () => {
  if (confirm('Are you sure you want to remove all blocked sites?')) {
    chrome.storage.sync.set({ blockedSites: [] }, () => {
      renderSiteList([]);
    });
  }
});

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initial render
chrome.storage.sync.get(['blockedSites'], (data) => {
  renderSiteList(data.blockedSites || []);
});

