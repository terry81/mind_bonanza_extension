# Mind Bonanza - Mindful Site Blocker

A simple, elegant, and privacy-focused Chrome extension that helps you block distracting websites and transform those moments into mindful meditation breaks.

## Features

- **Meditation Timer**: When you try to access a blocked site, you're redirected to a beautiful meditation page with a customizable timer (default 7 minutes)
- **Privacy First**: All your data stays on your device. No tracking, no analytics, no external servers
- **Simple & Fast**: Clean, intuitive interface that's easy to use
- **Customizable Timer**: Choose from preset times (3, 5, 7, 10, 15 minutes) or set a custom duration
- **Completion Sound**: Pleasant bell tones notify you when meditation is complete
- **Inspirational Quotes**: Random meditation quotes to inspire your practice
- **Statistics**: See how many sites you've blocked at a glance
- **Import/Export**: Backup and restore your blocked sites list
- **Smart Validation**: Automatically validates and cleans domain names
- **Beautiful UI**: Modern, gradient-based design that's pleasant to use
- **Efficient**: Uses minimal resources

## Privacy & Security

Unlike many site blockers that request access to all your browsing data, Mind Bonanza:

- **Local storage only**: All data stored locally using Chrome's sync storage
- **No analytics**: Zero tracking or data collection
- **No external servers**: No data ever leaves your device
- **Input validation**: Protects against XSS and malicious input
- **Open source**: Code is transparent and auditable

## Installation

### From Source

1. Clone this repository or download the ZIP file
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked"
5. Select the extension directory
6. The extension is now installed!

### From Chrome Web Store (Coming Soon)

Once published, you'll be able to install directly from the Chrome Web Store.

## Quick Start

1. **Pin the extension** (optional): Click the puzzle icon in Chrome toolbar and pin Mind Bonanza
2. **Click the Mind Bonanza icon** in your Chrome toolbar
3. **Enter a domain** (e.g., `facebook.com`, `youtube.com`)
4. **Click "Block Site"** or press Enter
5. **Try to visit the site** - you'll be redirected to a meditation page!
6. **Choose your meditation time** - use presets or set a custom duration
7. **Start meditating** - take a mindful break instead of getting distracted

### Advanced Features

**Import/Export:**
- Click "Export" to save your blocked sites as a backup JSON file
- Click "Import" to restore from a previous backup
- Click "Clear All" to remove all blocked sites at once

**Domain Validation:**
The extension automatically cleans your input:
- `https://www.facebook.com` → `facebook.com`
- `reddit.com/r/anything` → `reddit.com`
- Blocks all variations: http, https, www, and subdomains

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: 
  - `declarativeNetRequest`: To block websites
  - `storage`: To save your blocked sites list
- **Storage**: Uses Chrome's sync storage (syncs across your Chrome browsers)
- **Size**: Lightweight (~10KB)
- **Performance**: Minimal resource usage

## Why IronWill?

| Feature | IronWill | Other Extensions |
|---------|-------------|------------------|
| Privacy-focused | No tracking | Often track usage |
| Minimal permissions | Only what's needed | Request access to all sites |
| Local-only data | Never leaves device | Often sync to external servers |
| Open source | Transparent code | Often proprietary |
| Import/Export | Full control | Limited or missing |
| Modern UI | Beautiful design | Often dated |

## Tips & Tricks

- Use base domains (e.g., `facebook.com` instead of `www.facebook.com`)
- The extension blocks all variations automatically
- Export your list regularly as a backup
- If Chrome Sync is enabled, your blocked sites sync across all your Chrome browsers
- You can block specific subdomains (e.g., `m.facebook.com`)

## FAQ

**Q: Does this extension track my browsing?**  
A: No. Zero tracking, zero analytics. All data stays on your device.

**Q: Why doesn't it request host_permissions?**  
A: We use declarativeNetRequest which doesn't require reading your browsing data.

**Q: Can I sync my blocked sites across devices?**  
A: Yes! They automatically sync via Chrome's built-in sync storage.

**Q: Is my data sent to any servers?**  
A: Never. Everything stays local or syncs via Chrome's native sync (encrypted by Google).

**Q: What if I want to temporarily disable blocking?**  
A: Remove the site from the list, or disable the extension in `chrome://extensions/`.

## Troubleshooting

**Sites not blocking?**
- Verify the domain is correctly formatted (no protocols or paths)
- Try reloading the extension in `chrome://extensions/`
- Check the browser console for errors

**Import not working?**
- Make sure the JSON file has a `sites` array
- Export first to see the correct format

## Contributing

Contributions are welcome! Please:
- Report bugs via GitHub issues
- Suggest features that align with our privacy-first philosophy
- Submit pull requests with clear descriptions
- Keep the code simple and maintainable

## License

MIT License - Feel free to use, modify, and distribute. See [LICENSE](LICENSE) for details.

## Privacy Policy

See [PRIVACY.md](PRIVACY.md) for our comprehensive privacy policy.

## Future Roadmap

- [ ] Custom block messages
- [ ] Scheduled blocking (block sites during certain hours)
- [ ] Whitelist mode (allow only specific sites)
- [ ] Password protection
- [ ] Time tracking and productivity statistics
- [ ] Wildcard support for subdomains
- [ ] Temporarily disable with timer

## Changelog

### Version 2.0.0 (Current)
- Privacy-first redesign (removed invasive permissions)
- Modern UI with gradient theme
- Import/Export functionality
- Smart domain validation
- Statistics counter
- Improved error handling
- Fixed blocking functionality

### Version 1.0.0
- Basic site blocking functionality

---

Made with care for productivity and privacy

