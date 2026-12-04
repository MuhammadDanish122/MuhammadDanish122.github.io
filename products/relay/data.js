/* Relay demo data. Every person, business and message here is made up for the demo. */
window.RELAY_CHANNELS = [
  { id: 'whatsapp',  name: 'WhatsApp',  short: 'WA', color: '#25D366' },
  { id: 'telegram',  name: 'Telegram',  short: 'TG', color: '#2AABEE' },
  { id: 'instagram', name: 'Instagram', short: 'IG', color: '#E1306C' },
  { id: 'messenger', name: 'Messenger', short: 'MS', color: '#0084FF' },
  { id: 'teams',     name: 'Teams',     short: 'TM', color: '#6264A7' },
  { id: 'gmail',     name: 'Gmail',     short: 'GM', color: '#EA4335' },
  { id: 'outlook',   name: 'Outlook',   short: 'OL', color: '#0F78D4' }
];

window.RELAY_THREADS = [
  {
    id: 't1', channel: 'whatsapp', name: 'Sara Malik', org: 'Bloom Bakery', time: '6:48 AM', order: 1, bucket: 'reply', unread: 3,
    summary: 'Wants the landing page live before Saturday’s sale and asks if Friday night works.',
    why: 'A client with a deadline tomorrow. She asked a direct yes or no question.',
    messages: [
      { me: false, t: '11:52 PM', text: 'Hi Danish! Hope you’re well 🙂' },
      { me: false, t: '11:53 PM', text: 'We’re doing a big weekend sale on Saturday. Any chance the new landing page can be live before then?' },
      { me: false, t: '6:48 AM',  text: 'Even Friday night is fine. Just let me know so I can tell the team.' }
    ],
    draft: {
      base:   'Hi Sara! Yes, Friday night works. I’ll have the landing page live by 9 PM and send you the link so you can check it before the sale. If you have any final photos or prices, send them by Friday noon and I’ll include them.',
      short:  'Hi Sara, yes. It’ll be live Friday by 9 PM. Send any final photos or prices by noon.',
      warm:   'Morning Sara! Love that you’re doing a weekend sale 🎉 Yes, Friday night works perfectly. I’ll have the page live by 9 PM and send you the link first. Any last photos or prices, just drop them here by noon Friday.',
      formal: 'Hi Sara, thank you for the update. I can confirm the landing page will be live by 9 PM on Friday. Please share any final images or pricing by Friday noon so they can be included.'
    }
  },
  {
    id: 't2', channel: 'gmail', name: 'Omar Siddiqui', org: 'Northgate Logistics', time: '5:30 AM', order: 2, bucket: 'reply', unread: 1,
    summary: 'Sent the signed proposal and asks for the first invoice and a kickoff time next week.',
    why: 'New paid work. He is waiting on an invoice and a meeting time from you.',
    messages: [
      { me: false, t: '5:30 AM', text: 'Hi Danish,\n\nPlease find the signed proposal attached. We’re happy to go ahead with the 6-week plan.\n\nCould you send the first invoice and suggest a kickoff call next week? Tuesday or Wednesday afternoon suits us.\n\nBest,\nOmar' }
    ],
    draft: {
      base:   'Hi Omar,\n\nThank you for sending the signed proposal. I’m glad we’re moving ahead.\n\nI’ll send the first invoice today. For kickoff, does Tuesday at 3 PM work for you? I’ll share a short agenda the day before.\n\nBest,\nDanish',
      short:  'Hi Omar, thanks for the signed proposal. Invoice coming today. Tuesday 3 PM for kickoff?\n\nDanish',
      warm:   'Hi Omar,\n\nGreat news, and thank you for the trust! I’m really looking forward to working with the Northgate team.\n\nI’ll get the first invoice to you today. How does Tuesday at 3 PM sound for kickoff? I’ll send a short agenda the day before so we hit the ground running.\n\nBest,\nDanish',
      formal: 'Dear Omar,\n\nThank you for returning the signed proposal. I will issue the first invoice today.\n\nI would like to propose Tuesday at 3:00 PM for the kickoff meeting. An agenda will follow the day prior.\n\nKind regards,\nDanish'
    }
  },
  {
    id: 't3', channel: 'teams', name: 'Ayesha Khan', org: 'Product sync', time: '7:02 AM', order: 3, bucket: 'reply', unread: 2,
    summary: 'Needs your two-line status update for the 10 AM sync.',
    why: 'Has a deadline in under three hours.',
    messages: [
      { me: false, t: '6:58 AM', text: 'Morning! Quick one before the 10 AM sync' },
      { me: false, t: '7:02 AM', text: 'Can you drop a two-line status on the dashboard work? Just what’s done and what’s blocked.' }
    ],
    draft: {
      base:   'Morning Ayesha! Done: the new dashboard charts and CSV export are finished and tested. Blocked: still waiting on API access for the billing data, so that panel is on hold.',
      short:  'Done: charts and CSV export. Blocked: billing API access.',
      warm:   'Morning Ayesha 👋 Done: charts and CSV export are finished and tested. Blocked: still waiting on billing API access, so that one panel is paused. Happy to explain more at 10!',
      formal: 'Good morning Ayesha. Completed: dashboard charts and CSV export, both tested. Blocked: billing panel, pending API access.'
    }
  },
  {
    id: 't4', channel: 'instagram', name: 'Lumen Studio', org: 'Brand DM', time: '1:14 AM', order: 4, bucket: 'reply', unread: 1,
    summary: 'A design studio asks about your rates for a 5-page website.',
    why: 'A possible new client asking about price.',
    messages: [
      { me: false, t: '1:14 AM', text: 'Hey! Saw your portfolio post. What would you charge for a 5-page site with a booking form? We’d like to start in January.' }
    ],
    draft: {
      base:   'Hey, thanks for reaching out! A 5-page site with a booking form usually takes me about two weeks. January works. If you share your current site and what the booking form needs to do, I’ll send a clear quote within a day.',
      short:  'Thanks! About two weeks of work, January works. Send me your current site and booking needs and I’ll quote within a day.',
      warm:   'Hey, thank you so much, glad you liked the post! 🙌 A 5-page site with booking is usually about two weeks for me, and January is great. Send over your current site and what the booking form should do, and I’ll get you a clear quote within a day.',
      formal: 'Hello, thank you for your message. A five-page website with a booking form typically takes around two weeks, and a January start is possible. Please share your current website and booking requirements, and I will provide a quote within one business day.'
    }
  },
  {
    id: 't5', channel: 'telegram', name: 'Bilal (Dev group)', org: 'Freelance devs', time: '12:40 AM', order: 5, bucket: 'reply', unread: 4,
    summary: 'Asks if you can review his pull request before lunch.',
    why: 'He mentioned you by name and gave a time.',
    messages: [
      { me: false, t: '12:31 AM', text: 'Pushed the auth fix finally 😅' },
      { me: false, t: '12:40 AM', text: '@Danish could you review the PR before lunch tomorrow? Want to merge before the weekend.' }
    ],
    draft: {
      base:   'Nice work Bilal! I’ll review it this morning and leave comments by 12. If it looks good I’ll approve so you can merge before the weekend.',
      short:  'On it, comments by 12.',
      warm:   'Nice one Bilal, that fix was a pain 😄 I’ll go through it this morning and have comments by 12. If all good, I’ll approve so you can merge before the weekend.',
      formal: 'Thanks Bilal. I will review the pull request this morning and share comments by 12 PM.'
    }
  },
  {
    id: 't6', channel: 'outlook', name: 'Hina Raza', org: 'Crescent Clinic', time: '8:15 PM', order: 6, bucket: 'waiting', unread: 0,
    summary: 'Said she’ll confirm the new opening hours with her team by Monday.',
    why: 'Ball is in her court. Relay will remind you Monday if nothing comes in.',
    messages: [
      { me: true,  t: '6:10 PM', text: 'Hi Hina, could you confirm the new opening hours so I can update the site?' },
      { me: false, t: '8:15 PM', text: 'Thanks Danish, I’ll check with the team and confirm by Monday.' }
    ],
    draft: {
      base:   'Thanks Hina, Monday is perfect. I’ll update the site as soon as I have the hours.',
      short:  'Monday works, thanks!',
      warm:   'Thanks so much Hina, Monday is perfect. I’ll update everything the moment I hear back 🙂',
      formal: 'Thank you Hina. Monday works well; I will update the website once the hours are confirmed.'
    }
  },
  {
    id: 't7', channel: 'messenger', name: 'Kamran Ali', org: 'Friend', time: '11:20 PM', order: 7, bucket: 'waiting', unread: 0,
    summary: 'Checking if Saturday cricket is still on. Waiting for others in the group.',
    why: 'No decision needed from you yet.',
    messages: [
      { me: false, t: '11:20 PM', text: 'Saturday cricket still on? Waiting to hear from Fahad and Zain' }
    ],
    draft: {
      base:   'I’m in for Saturday! Let me know once Fahad and Zain confirm.',
      short:  'I’m in 👍',
      warm:   'Count me in for Saturday 🏏 Shout once Fahad and Zain confirm!',
      formal: 'I can make Saturday. Please let me know once the others confirm.'
    }
  },
  {
    id: 't8', channel: 'gmail', name: 'Accounts, Northgate', org: 'Finance', time: '9:40 PM', order: 8, bucket: 'waiting', unread: 0,
    summary: 'Your November invoice is approved and will be paid within 5 business days.',
    why: 'Payment is on its way. Nothing to do.',
    messages: [
      { me: false, t: '9:40 PM', text: 'Hello,\n\nInvoice #1042 has been approved and is scheduled for payment within 5 business days.\n\nRegards,\nAccounts' }
    ],
    draft: {
      base:   'Thank you for confirming. Much appreciated.\n\nDanish',
      short:  'Thanks for confirming!',
      warm:   'Thank you so much for the quick approval, really appreciated!\n\nDanish',
      formal: 'Thank you for the confirmation.\n\nKind regards,\nDanish'
    }
  },
  {
    id: 't9', channel: 'whatsapp', name: 'Family group', org: '14 members', time: '10:05 PM', order: 9, bucket: 'ignore', unread: 23,
    summary: '23 messages about Sunday lunch plans. Mostly photos and jokes. Nothing asked of you.',
    why: 'No question for you. Relay will flag it if someone mentions you.',
    messages: [
      { me: false, t: '9:12 PM', text: 'Ammi: Sunday lunch at our place, everyone come 🍲' },
      { me: false, t: '9:40 PM', text: 'Usman: 📸 photo' },
      { me: false, t: '10:05 PM', text: 'Nadia: Haha yes! See you all Sunday' }
    ],
    draft: {
      base:   'Count me in for Sunday! 🙂',
      short:  'I’ll be there!',
      warm:   'Wouldn’t miss it, see you all Sunday ❤️',
      formal: 'I’ll be there on Sunday.'
    }
  },
  {
    id: 't10', channel: 'instagram', name: '6 brand accounts', org: 'Promotions', time: '2:30 AM', order: 10, bucket: 'ignore', unread: 6,
    summary: 'Sale announcements and story mentions. No action needed.',
    why: 'Promotional messages.',
    messages: [ { me: false, t: '2:30 AM', text: 'Flash sale! 40% off this weekend only ✨' } ],
    draft: { base: 'Thanks!', short: 'Thanks!', warm: 'Thanks so much!', formal: 'Thank you.' }
  },
  {
    id: 't11', channel: 'outlook', name: 'Newsletters', org: '4 emails', time: '4:00 AM', order: 11, bucket: 'ignore', unread: 4,
    summary: 'Weekly digests from tools you follow. Safe to read later.',
    why: 'Bulk mail.',
    messages: [ { me: false, t: '4:00 AM', text: 'Your weekly product digest is here: 5 new features this week.' } ],
    draft: { base: 'Thanks!', short: 'Thanks!', warm: 'Thanks!', formal: 'Thank you.' }
  },
  {
    id: 't12', channel: 'telegram', name: 'Crypto Alerts', org: 'Channel', time: '3:17 AM', order: 12, bucket: 'ignore', unread: 9,
    summary: 'Nine automated price alerts.',
    why: 'Automated channel.',
    messages: [ { me: false, t: '3:17 AM', text: 'Market update: BTC moved 2.1% in the last hour.' } ],
    draft: { base: 'Thanks', short: 'Thanks', warm: 'Thanks', formal: 'Thank you.' }
  },
  {
    id: 't13', channel: 'teams', name: 'Design channel', org: '#design', time: '12:05 AM', order: 13, bucket: 'ignore', unread: 5,
    summary: 'Team sharing moodboards for next month. You’re not tagged.',
    why: 'FYI only.',
    messages: [ { me: false, t: '12:05 AM', text: 'Zara: dropped some moodboard ideas for January in the folder 🎨' } ],
    draft: { base: 'These look great!', short: 'Nice!', warm: 'These look amazing, great work!', formal: 'Thank you for sharing.' }
  },
  {
    id: 't14', channel: 'messenger', name: 'Rehan Butt', org: 'Old classmate', time: '1:50 AM', order: 14, bucket: 'reply', unread: 1,
    summary: 'Wants to catch up and asks if you’re free for coffee next week.',
    why: 'A personal question, no rush. Lower priority than client messages.',
    messages: [ { me: false, t: '1:50 AM', text: 'Yaar long time! Free for chai next week sometime?' } ],
    draft: {
      base:   'Rehan! Been way too long. Yes, let’s do chai next week. Thursday evening work for you?',
      short:  'Yes! Thursday evening?',
      warm:   'Rehan!! It’s been ages 😄 Definitely up for chai next week. Does Thursday evening work?',
      formal: 'Hi Rehan, great to hear from you. I’m free Thursday evening next week if that suits you.'
    }
  }
];
