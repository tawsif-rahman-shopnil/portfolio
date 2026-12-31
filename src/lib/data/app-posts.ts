import { profile } from './resume';

export interface PostSection {
	id: string;
	/** Chapter name in the contents list. Repeat it on every section of the chapter. */
	group?: string;
	title: string;
	paragraphs: string[];
	/** Numbered steps */
	steps?: string[];
	list?: string[];
	note?: string;
	/** File name in static/images/apps, without the extension */
	shot?: { src: string; alt: string; caption: string };
}

export interface AppPost {
	path: string;
	app: string;
	scene: string;
	accent: string;
	ogImage: string;
	/** Last rewrite, YYYY-MM-DD. POST_DATE when left out. */
	updated?: string;
	/** <title>, under 60 characters */
	seoTitle: string;
	/** Meta description, under 160 characters */
	seoDescription: string;
	heading: string;
	intro: string;
	keywords: string[];
	category: string;
	schemaCategory: string;
	os: string;
	playStore: string;
	appStore?: string;
	appStoreId?: string;
	facts: { label: string; value: string }[];
	sections: PostSection[];
	faq: { q: string; a: string }[];
}

export const POST_DATE = '2026-12-24';

const play = (id: string, campaign: string) =>
	`https://play.google.com/store/apps/details?id=${id}&referrer=utm_source%3Dwebsite%26utm_medium%3Dblog%26utm_campaign%3D${campaign}`;

const PH_APP_STORE = 'https://apps.apple.com/us/app/pocket-hishab/id6759366572';

export const posts: Record<'pocket-hishab' | 'habitup' | 'decode', AppPost> = {
	'pocket-hishab': {
		path: '/apps/pocket-hishab/',
		app: 'Pocket Hishab',
		scene: 'pocket-hishab',
		accent: '#22c55e',
		ogImage: 'pocket-hishab',
		updated: '2026-12-31',
		seoTitle: 'Pocket Hishab Guide: Expense Tracker in Taka (BDT)',
		seoDescription:
			'The full Pocket Hishab user manual: track expenses in taka, read bKash and bank SMS, set budgets, follow loans, DPS and FDR, and back up your records.',
		heading: 'Pocket Hishab user guide: track every taka, step by step',
		intro:
			'This is the complete manual for Pocket Hishab, the free expense tracker I built for Bangladesh. It covers every feature, from your first wallet to backups, with the exact buttons to tap. Read it in order, or jump to the part you need.',
		keywords: [
			'Pocket Hishab user guide',
			'how to use Pocket Hishab',
			'expense tracker Bangladesh',
			'expense tracker in taka',
			'daily hishab app',
			'bKash expense tracker',
			'DPS and FDR tracker',
			'money manager Bangladesh'
		],
		category: 'User guide',
		schemaCategory: 'FinanceApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.pocket_hishab', 'pocket-hishab'),
		appStore: PH_APP_STORE,
		appStoreId: '6759366572',
		facts: [
			{ label: 'Guide covers', value: 'Version 2.0.8' },
			{ label: 'Price', value: 'Free, with an optional Pro plan' },
			{ label: 'Works on', value: 'Android and iPhone (iOS 15+)' },
			{ label: 'Account', value: 'Not needed' },
			{ label: 'Internet', value: 'Not needed for daily use' },
			{ label: 'Currency', value: 'Bangladeshi taka (BDT)' }
		],
		sections: [
			{
				id: 'first-steps',
				group: 'Getting started',
				title: 'Set up the app in four steps',
				paragraphs: [
					'Install Pocket Hishab and open it. There is no sign-up: your records are kept on your phone, in an encrypted database.',
					'Do these four things first. The rest of the app works better once they are done.'
				],
				steps: [
					'Open Profile, then Wallets, and add the places where you keep money: a bank, bKash, Nagad or cash.',
					'Write the balance you have now as Opening balance. It is not counted as income.',
					'Tap the round + button at the bottom to write down what you spend.',
					'Open Profile, then Backup, so that a lost phone does not mean lost records.'
				],
				note: 'This guide describes version 2.0.8. If your screens look different, update the app. A new version can reach Google Play and the App Store on different days.'
			},
			{
				id: 'screens',
				group: 'Getting started',
				title: 'Find your way around',
				paragraphs: ['The app has four tabs and one round + button.'],
				list: [
					'Home: your current balance, income, expenses, a spending chart and recent entries.',
					'Activity: every entry, with filters for dates and wallets.',
					'Stats: spending by week, month or year.',
					'Profile: wallets, budgets, Money Check, message import, backup and settings.',
					'The + button: Write, Speak, Form, Loans, Savings and Repeat. On iPhone it also has Paste SMS.'
				],
				shot: {
					src: 'pocket-hishab-home',
					alt: 'Pocket Hishab home screen with balance, income, expenses and a spending chart in taka',
					caption: 'Home: balance, income and expenses at a glance.'
				}
			},
			{
				id: 'wallets',
				group: 'Getting started',
				title: 'Add your wallets',
				paragraphs: [
					'A wallet is one place where you keep money. Keeping them separate is what makes your balance correct. A Cash wallet is already there.'
				],
				steps: [
					'Open Profile, then Wallets, and tap +.',
					'Choose a type: Bank, MFS (bKash, Nagad, Rocket), Card, Cash or Other.',
					'Give it a name and write the balance you have now as Opening balance.',
					'Tap a wallet to see its balance and history.'
				],
				list: [
					'Taking out cash is not spending. The app moves an ATM withdrawal or cash-out into your Cash wallet, and only the fee counts as an expense.',
					'If a balance looks wrong, open the wallet and tap Recalculate. If your Android wallet shows SMS Sync instead, tap that.'
				]
			},
			{
				id: 'write',
				group: 'Add income and expenses',
				title: 'Type a sentence, get separate entries',
				paragraphs: [
					'This is the quickest way to keep a daily hishab. One sentence can hold many payments, in English or Bangla.'
				],
				steps: [
					'Tap the + button, then Write.',
					'Write what you bought and the amount, such as “lunch 180, rickshaw 60, groceries 850”.',
					'Add a day if it was not today, such as “yesterday bazar 850”.',
					'Tap Continue. Check every entry, and tap one to change it.',
					'Tap Save. Nothing is saved before that.'
				],
				note: 'If you correct a category, the app remembers it for next time.',
				shot: {
					src: 'pocket-hishab-review',
					alt: 'Check and Save screen in Pocket Hishab with four entries read from one typed sentence',
					caption: 'Check and Save: one sentence, four entries.'
				}
			},
			{
				id: 'speak',
				group: 'Add income and expenses',
				title: 'Speak instead of typing',
				paragraphs: ['You can say your expenses in Bangla, English or a mix of both.'],
				steps: [
					'Tap the + button, then Speak.',
					'The first time, the app asks to download voice entry. This happens once, and then it works without internet.',
					'Say what you spent, and tap again when you are done.',
					'Check the words and amounts, then tap Continue.'
				],
				note: 'Your voice is read on the phone and is not kept. Speech can be misheard, so always check the amounts.'
			},
			{
				id: 'form',
				group: 'Add income and expenses',
				title: 'Use the form for every detail',
				paragraphs: [
					'Tap the + button, then Form, when you want to set everything yourself: expense or income, amount, date and time, category, wallet, merchant and notes.',
					'If no category fits, tap Show more, then Add category, and pick an icon and a colour. Category names are in English, and the app checks the spelling.'
				]
			},
			{
				id: 'repeat',
				group: 'Add income and expenses',
				title: 'Let salary, rent and bills add themselves',
				paragraphs: ['Use a repeating entry for anything that comes every week, month or year.'],
				steps: [
					'Tap the + button, then Repeat, then Add Repeating Entry.',
					'Write the amount, the category and the start date.',
					'The app adds it once each time, even if you did not open the app that day.'
				],
				note: 'Do not repeat a salary that already comes in by bank message, or it counts twice.'
			},
			{
				id: 'sms-android',
				group: 'bKash, Nagad and bank SMS',
				title: 'Read payment messages on Android',
				paragraphs: [
					'Your bank and mobile wallet already text you about most payments. With your permission, the app turns messages from bKash, Nagad, Rocket and many banks into entries.'
				],
				steps: [
					'Open Profile, then Read Past Bank Messages, and allow the app to read messages.',
					'Choose your banks. The last 90 days are added, and nothing is added twice.',
					'New payments from those banks are then added by themselves.',
					'If a bank was not found, open its wallet, turn on Auto-log from SMS and pick the sender.'
				],
				note: 'Only messages from the banks you choose are kept, and they stay on your phone. This is optional: you can always add entries by hand. Pocket Hishab does not connect to your bank or wallet account.'
			},
			{
				id: 'sms-iphone',
				group: 'bKash, Nagad and bank SMS',
				title: 'Import payment messages on iPhone',
				paragraphs: ['An iPhone does not let any app read your messages by itself, so you pass them on.'],
				steps: [
					'Copy a bank message in the Messages app.',
					'Open Profile, then Paste & Import SMS.',
					'Check the payment, choose a wallet and tap Import.',
					'To save steps, open Set up Auto-Import and follow the pictures. It uses Apple’s Shortcuts app to pass new bank messages to Pocket Hishab.'
				]
			},
			{
				id: 'sms-review',
				group: 'bKash, Nagad and bank SMS',
				title: 'Check messages the app is not sure about',
				paragraphs: [
					'An unclear message is not guessed. It waits in the SMS inbox and is not counted until you decide.'
				],
				steps: [
					'Tap the “SMS waiting to import” banner at the top of the app. On iPhone you can also open Profile, then Saved SMS inbox.',
					'Tap Review & import under the message.',
					'Check the amount, the category and the wallet, then tap Import.',
					'Tap Remove if it is not a payment, or if you already wrote it down yourself.'
				]
			},
			{
				id: 'activity',
				group: 'Understand your money',
				title: 'Find and correct an entry',
				paragraphs: ['The Activity tab holds every entry, newest first.'],
				steps: [
					'Open Activity and choose All, Income or Expense.',
					'Tap Filters to pick dates and a wallet.',
					'Tap an entry, then the pencil to change it or the bin to delete it.'
				],
				shot: {
					src: 'pocket-hishab-activity',
					alt: 'Activity screen in Pocket Hishab listing expenses by day with categories',
					caption: 'Activity: every entry, day by day.'
				}
			},
			{
				id: 'stats',
				group: 'Understand your money',
				title: 'See where your money goes',
				paragraphs: [
					'Open the Stats tab and choose a week, month or year. You see the total, the trend and the categories that cost the most. Tap the bolt for a few short tips about your own numbers.',
					'Look at your two largest categories first. A small cut there saves more than counting every cup of tea.'
				],
				note: 'Loans and moving money between your own wallets are not counted as spending.',
				shot: {
					src: 'pocket-hishab-stats',
					alt: 'Statistics screen in Pocket Hishab with total expenses and the monthly spending trend',
					caption: 'Stats: this month’s total and trend.'
				}
			},
			{
				id: 'money-check',
				group: 'Understand your money',
				title: 'Catch fees and missing money with Money Check',
				paragraphs: [
					'Open Profile, then Money Check. It shows what bKash, Nagad, Rocket and banks charged you each month.',
					'Under Missing money, it compares your records with the balances in your bank messages. Tap a difference to see likely reasons and choose what to do.',
					'When a balance looks odd, the app asks you about it. Answer in your own words, such as “medicine 300, the rest was groceries”, check the preview and save.'
				],
				note: 'Money Check never adds anything by itself. It needs bank messages that contain a balance.'
			},
			{
				id: 'budgets',
				group: 'Plan ahead',
				title: 'Set a budget and get a warning in time',
				paragraphs: ['A budget is a monthly limit for one category. Start with one and keep it realistic.'],
				steps: [
					'Open Profile, then Budgets, and tap +.',
					'Choose a category, such as Food, and write the most you want to spend in a month.',
					'Choose when to be warned. The app suggests 80%.',
					'Tap Save Budget. The page shows how much is left.'
				],
				note: 'You get one alert at the point you chose, and another if you go over the limit.',
				shot: {
					src: 'pocket-hishab-budgets',
					alt: 'Monthly budgets by category in Pocket Hishab showing the amount left',
					caption: 'Budgets: what is left in each category.'
				}
			},
			{
				id: 'loans',
				group: 'Plan ahead',
				title: 'Remember who owes whom',
				paragraphs: ['Keep money you lent and borrowed in one place, with due dates.'],
				steps: [
					'Tap the + button, then Loans, then Add Loan.',
					'Choose I lent or I borrowed, and add the person and the amount.',
					'Set a due date if you want a reminder.',
					'When money comes back, open the loan and write the payment. A part payment works too.'
				],
				note: 'A loan changes your wallet balance, but it is not spending or income.',
				shot: {
					src: 'pocket-hishab-loans',
					alt: 'Loans screen in Pocket Hishab with money lent, money borrowed and due dates',
					caption: 'Loans: both directions, with due dates.'
				}
			},
			{
				id: 'savings',
				group: 'Plan ahead',
				title: 'Follow your DPS, FDR, gold and emergency fund',
				paragraphs: [
					'Money you save leaves your wallet, but it is not spending. The app keeps it separate, so your expenses stay honest.'
				],
				steps: [
					'Tap the + button, then Savings, then Add Savings.',
					'Choose the kind, give it a name and write the amount. For gold, add the weight in grams.',
					'For a DPS, choose Add every month for me, or add each instalment yourself.',
					'When it matures, open it, tap Matured or Closed and write the full amount you received. Only the profit counts as income.'
				],
				shot: {
					src: 'pocket-hishab-savings',
					alt: 'Savings screen in Pocket Hishab with gold, FDR, an emergency fund and DPS',
					caption: 'Savings: gold, FDR, emergency fund and DPS.'
				}
			},
			{
				id: 'reminders',
				group: 'Plan ahead',
				title: 'Choose your reminders',
				paragraphs: ['Open Profile, Preferences, then Reminders, and turn on what helps you.'],
				list: [
					'Daily reminder at 9:00 PM.',
					'Evening cash question: if you took out cash and did not write down where it went, the app asks once. Type or say what you bought, or tap I still have this cash.',
					'Weekly summary on Saturday at 9:00 AM.'
				]
			},
			{
				id: 'backup',
				group: 'Keep your records safe',
				title: 'Back up, and move to a new phone',
				paragraphs: [
					'Your records live on your phone, so a backup is the only way to get them back if it is lost. The backup is locked with a password you choose.'
				],
				steps: [
					'Open Profile, then Backup, and choose a password.',
					'Connect your Google account and tap Back up now, or tap Save backup file and keep the file somewhere else.',
					'Choose how often to back up by itself: daily, weekly or monthly.',
					'On a new phone, install the app and tap Restore a Backup on the first page.'
				],
				note: 'Write the password down somewhere safe. Nobody can recover it, not even me. If you do not see Google Drive on your iPhone, use a backup file.'
			},
			{
				id: 'excel',
				group: 'Keep your records safe',
				title: 'Export to Excel or CSV, or bring records in',
				paragraphs: [
					'Open Profile, then Excel & CSV. The Excel file holds your transactions, loans and savings. The CSV file holds transactions only.',
					'To import, choose a file with headings such as Date, Type, Amount and Category. You see everything before it is saved, and entries you already have are skipped.'
				],
				note: 'These files have no password, so be careful where you share them. To move to a new phone, use a backup instead.'
			},
			{
				id: 'lock',
				group: 'Keep your records safe',
				title: 'Lock the app and switch to dark mode',
				paragraphs: [
					'Open Profile, Preferences, then App Lock, and turn on Enable App Lock. Set a 4-digit PIN, and use your fingerprint or face if your phone supports it. The app locks again after five minutes in the background.',
					'In Preferences you can also choose Light, Dark or System.'
				],
				shot: {
					src: 'pocket-hishab-dark',
					alt: 'Pocket Hishab home screen in dark mode',
					caption: 'Home in dark mode.'
				}
			},
			{
				id: 'privacy',
				group: 'Keep your records safe',
				title: 'What stays on your phone',
				paragraphs: [
					'Your entries, balances and bank messages are kept on your phone and are not sent to me or to an AI company. They leave the phone only when you make a backup or save a file.',
					'The app uses the internet for a few things: Google Drive backup if you connect it, optional downloads, Pro purchases and coupon codes, notifications and app updates.'
				],
				note: 'Before version 2.0.8, the app used an online account and an online AI service to read messages. If you have an older version, update it.'
			},
			{
				id: 'pro',
				group: 'Pro and older accounts',
				title: 'Ask questions with Money Chat (Pro)',
				paragraphs: [
					'Everything above is free. Pro adds Money Chat, where you ask about your own records, and a larger AI model that runs on your phone. Open Profile, then Pocket Hishab Pro, to see the current price.',
					'Ask something like “How much did I spend on food this month?” or “Who owes me money?”. The answer is calculated on your phone.'
				],
				list: [
					'On Android, Pro is a monthly subscription that you can cancel in Google Play.',
					'On iPhone, Pro is not sold. It opens with a coupon code.',
					'The AI model is optional: a 2.6 GB download for phones with 8 GB of memory (on Android, version 11 or later). Money Chat works without it, with simpler answers.',
					'If Pro ends, your records and backups stay.'
				],
				shot: {
					src: 'pocket-hishab-chat',
					alt: 'Money Chat in Pocket Hishab answering a question about food spending this month',
					caption: 'Money Chat, part of Pro.'
				}
			},
			{
				id: 'older-version',
				group: 'Pro and older accounts',
				title: 'If you used the older version',
				paragraphs: ['New users can skip this. If you had an online account, you can bring your records to your phone.'],
				steps: [
					'Open Profile, then Older Online Records, and sign in.',
					'Your records are copied to this phone and checked.',
					'Make a backup.',
					'To remove the online copy, open Profile, Account, then Delete Online Records.'
				]
			},
			{
				id: 'problems',
				group: 'Help',
				title: 'Fix common problems',
				paragraphs: ['Most problems have a quick fix. The app also has short steps under Profile, How to Use the App.'],
				list: [
					'A balance is wrong: open the wallet and tap Recalculate, or SMS Sync on Android. Then open Money Check and look for a missing fee or payment.',
					'A payment was counted twice: you probably typed it and also imported its message. Delete one of them in Activity.',
					'Bank messages are not added on Android: check that the app may read SMS in your phone settings, then open the wallet and check that Auto-log from SMS is on with the right sender.',
					'A message was read incorrectly: open the entry in Activity and tap the pencil.',
					'No reminders arrive: allow notifications for Pocket Hishab in your phone settings.',
					'A download stopped: tap it again and it continues where it was.'
				]
			}
		],
		faq: [
			{
				q: 'What does hishab mean?',
				a: 'Hishab is the Bangla word for accounts or calculation. A daily hishab is a record of what you earn and spend.'
			},
			{
				q: 'Is Pocket Hishab free?',
				a: 'Yes. Tracking, message import, budgets, loans, savings and backups are free. Pro is optional and adds Money Chat and a larger AI model on your phone.'
			},
			{
				q: 'Does Pocket Hishab work with bKash and Nagad?',
				a: 'It can read transaction SMS from bKash, Nagad, Rocket and many banks on Android if you allow it. On iPhone you paste the message or use a shortcut. It does not connect to your wallet account and is not affiliated with these companies.'
			},
			{
				q: 'Does it work without internet?',
				a: 'Yes. You can add entries, read messages and see your statistics offline. You need internet for Google Drive backup, optional downloads, buying Pro and updates.'
			},
			{
				q: 'Can I use it in Bangla?',
				a: 'You can type and speak your expenses in Bangla. The menus are in English.'
			},
			{
				q: 'What happens if I lose my phone?',
				a: 'Install the app on a new phone, tap Restore a Backup and enter your backup password. Without a backup, the records cannot be recovered.'
			},
			{
				q: 'Is Pocket Hishab available on iPhone?',
				a: 'Yes. It is free on the App Store and on Google Play. New features can reach one store before the other.'
			},
			{
				q: 'Does it give financial advice?',
				a: 'No. It helps you keep records and see patterns.'
			}
		]
	},

	habitup: {
		path: '/apps/habitup/',
		app: 'HabitUp',
		scene: 'habitup',
		accent: '#a3c63a',
		ogImage: 'habitup',
		updated: '2026-12-31',
		seoTitle: 'HabitUp Guide: Habit Tracker, Routine Planner & Timer',
		seoDescription:
			'The full HabitUp user manual: plan habits and routines, set alarms, use the focus timer, recover from a missed day and build habits with a friend.',
		heading: 'HabitUp user guide: build habits that survive a bad day',
		intro:
			'This is the complete manual for HabitUp, the free habit tracker I built around one idea: on a hard day, make the step smaller instead of giving up. It covers every feature, with the exact buttons to tap.',
		keywords: [
			'HabitUp user guide',
			'how to use HabitUp',
			'habit tracker app',
			'daily routine planner',
			'focus timer app',
			'habit tracker for Android and iPhone',
			'how to get back on track with habits',
			'accountability partner app'
		],
		category: 'User guide',
		schemaCategory: 'HealthApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.habit_ai', 'habitup'),
		appStore: 'https://apps.apple.com/app/id6852385347',
		appStoreId: '6852385347',
		facts: [
			{ label: 'Guide covers', value: 'Version 2.0.2' },
			{ label: 'Price', value: 'Free, contains ads' },
			{ label: 'Works on', value: 'Android and iPhone (iOS 15+)' },
			{ label: 'Account', value: 'Required' },
			{ label: 'Internet', value: 'Check-ins also work offline' },
			{ label: 'App language', value: 'English' }
		],
		sections: [
			{
				id: 'first-steps',
				group: 'Getting started',
				title: 'Set up HabitUp',
				paragraphs: ['You need an account, so that your habits stay in sync and you can connect with a mate.'],
				steps: [
					'Install HabitUp and create an account. If you signed up by email, confirm it with the link you receive.',
					'Choose what you want help with: daily habits, routines, fixed commitments or a bit of everything.',
					'Choose your support: on your own, with someone you trust, with AI Mate, or both.',
					'Choose your timezone, so plans and reminders follow your day.',
					'Try the short practice tour. Nothing in it changes your real activities.'
				],
				note: 'This guide describes version 2.0.2. If your screens look different, update the app. A new version can reach Google Play and the App Store on different days.'
			},
			{
				id: 'screens',
				group: 'Getting started',
				title: 'Find your way around',
				paragraphs: ['HabitUp has four tabs.'],
				list: [
					'Today: what you planned for the day, and the New activity button.',
					'Progress: consistency, streaks and history.',
					'Mate: your chats with AI Mate and the people you connect with.',
					'Profile: alarms, quiet hours, accessibility, privacy and your account.'
				],
				shot: {
					src: 'habitup-today',
					alt: 'HabitUp habit tracker showing today’s planned habits and progress',
					caption: 'Today: your plan and your progress so far.'
				}
			},
			{
				id: 'create',
				group: 'Plan your day',
				title: 'Create your first activity',
				paragraphs: ['Start with one activity. You can add more once it feels normal.'],
				steps: [
					'On Today, tap New activity and write what you will do, such as “Read a few pages”.',
					'Choose the type and the target minutes.',
					'Write Your smaller first step: something you could do even when tired, such as “Read one paragraph”.',
					'Choose how often it repeats and at what time.',
					'Turn on Ring an alarm if you want one, then tap Save my activity.'
				],
				note: 'The smaller first step matters most. On a hard day, the decision is already made.'
			},
			{
				id: 'types',
				group: 'Plan your day',
				title: 'Pick the right type and schedule',
				paragraphs: ['There are four types of activity:'],
				list: [
					'Flexible habit: something you want to do often, at a time you prefer.',
					'Recurring routine: a regular part of your day or week.',
					'Fixed commitment: something that happens at an exact time.',
					'One-time task: something you do once.'
				],
				note: 'An activity can repeat every day, on weekdays, on days you choose, every week, every month or every few days. Under Fine-tune your plan you can add a time window, a quantity such as pages or glasses, a cue such as “After breakfast”, and a private reason.'
			},
			{
				id: 'check-in',
				group: 'Do it, or do less',
				title: 'Check in with what you really did',
				paragraphs: ['Tap Check in on an activity and choose the honest answer:'],
				list: [
					'Full activity / already done.',
					'My starter step.',
					'Some progress.',
					'Intentional skip.',
					'Planned rest day.'
				],
				note: 'You can check in without internet. It is saved on your phone and syncs when you are connected again.'
			},
			{
				id: 'focus-timer',
				group: 'Do it, or do less',
				title: 'Focus on one thing with a timer',
				paragraphs: ['A countdown gives a task a clear start and end.'],
				steps: [
					'Tap Start on an activity.',
					'Tap Pause if you need a break, or +5 minutes to keep going.',
					'When you finish, choose what you did: the full activity, your starter step or some progress.'
				],
				note: 'The timer never marks an activity as done by itself.',
				shot: {
					src: 'habitup-focus',
					alt: 'Focus timer in the HabitUp app counting down a 25 minute reading session',
					caption: 'A 25-minute focus session.'
				}
			},
			{
				id: 'rescue-ladder',
				group: 'Do it, or do less',
				title: 'Use the Rescue Ladder on a hard day',
				paragraphs: [
					'Missing once is normal. What matters is the next choice. Tap Help me start on an activity to see your options:'
				],
				list: [
					'Try the original plan.',
					'Do your starter step for two minutes.',
					'Do just 30 seconds.',
					'Find a better time. The original time stays in your history.',
					'Choose a skip or rest day.',
					'Rethink the plan, if it keeps failing.'
				],
				shot: {
					src: 'habitup-rescue',
					alt: 'Rescue Ladder in the HabitUp app offering smaller steps for a missed habit',
					caption: 'The Rescue Ladder: smaller choices for a hard day.'
				}
			},
			{
				id: 'progress',
				group: 'See your progress',
				title: 'Read your consistency and streaks',
				paragraphs: ['Open Progress and choose 7, 30 or 90 days, for all activities or just one.'],
				list: [
					'Consistency: a full activity counts as 1 and a starter step as a half. Planned rest days are left out.',
					'Current streak: full activities in a row.',
					'Starter saves: the times you did the small step instead of nothing.',
					'Recovery wins: the times you came back after a miss.',
					'Comeback speed: how many chances passed before you returned. Lower is better.'
				],
				note: 'Watch consistency more than the streak. One missed day resets a streak, but it hardly moves a 30-day average.',
				shot: {
					src: 'habitup-progress',
					alt: 'HabitUp progress screen with 30 day habit consistency',
					caption: 'Consistency over 30 days.'
				}
			},
			{
				id: 'alarms',
				group: 'Alarms and reminders',
				title: 'Set an alarm that works',
				paragraphs: ['An alarm can start your activity, wait 15 minutes or be dismissed.'],
				steps: [
					'Open Profile, then Reminders & updates, and turn on Activity alarms.',
					'Open Alarm sound & setup and tap Set up alarms to give permission.',
					'On Android, choose a ringtone from your phone or your own music, up to 30 MB.',
					'Tap Test alarm to check it.'
				],
				list: [
					'On Android, an alarm rings for up to two minutes.',
					'On iPhone with iOS 26 or later, it rings as a system alarm if you allow it, even in silent mode. On older versions it is a normal notification.',
					'On iPhone, HabitUp uses the standard sound.'
				],
				shot: {
					src: 'habitup-alarm',
					alt: 'HabitUp alarm screen with start, snooze for 15 minutes and dismiss buttons',
					caption: 'Start, snooze or dismiss.'
				}
			},
			{
				id: 'quiet-hours',
				group: 'Alarms and reminders',
				title: 'Protect your rest with quiet hours',
				paragraphs: [
					'In Profile, under Reminders & updates, set when quiet hours start and end. Alarms stay silent during that time.',
					'If something must ring anyway, edit that activity and turn on Allow this reminder during quiet hours.'
				],
				note: 'If you snooze an alarm just before quiet hours, it can still ring, because you asked for it.'
			},
			{
				id: 'mate',
				group: 'Do it together',
				title: 'Connect with a mate',
				paragraphs: ['A mate is a friend who helps you keep going. There is no public feed.'],
				steps: [
					'Open Mate and tap Add a mate.',
					'Tap Send invitation and share it in any messaging app. It holds a link and a short code.',
					'Your friend installs HabitUp, opens Mate and enters the code.',
					'They accept, and you can chat.'
				],
				note: 'An invitation works once and expires after seven days. You can connect with several mates.',
				shot: {
					src: 'habitup-mate',
					alt: 'Chat with an accountability mate in the HabitUp habit tracker',
					caption: 'Cheer each other on, or focus together.'
				}
			},
			{
				id: 'sharing',
				group: 'Do it together',
				title: 'Choose what your mate can see',
				paragraphs: [
					'Connecting does not share your activities. In the chat, tap Share an activity and choose what this mate sees: today’s status, the schedule, a weekly summary or a note.',
					'You can also let HabitUp ask your mate to check on you when you have not checked in.'
				],
				list: [
					'Focus together: invite your mate to a focus session.',
					'Revoke sharing: your mate stops seeing the activity at once.',
					'Unpair, Block or Report a concern: open the chat options.'
				],
				note: 'Your private notes and your reason for an activity are never shared.'
			},
			{
				id: 'ai-mate',
				group: 'Do it together',
				title: 'Ask AI Mate for a small next step',
				paragraphs: [
					'AI Mate can help you start, review your week or suggest an easier plan. Open Mate, then AI Mate, choose an activity and tap Enable AI Mate.',
					'Without a download, suggestions come from your saved plan. To type your own questions, download the AI model under Profile, On-device AI.'
				],
				list: [
					'The download is 2.6 GB and happens once. Wi-Fi is best.',
					'It needs a phone with about 8 GB of memory, on Android 11 or iOS 15 and later.',
					'It runs on your phone, also without internet. Your activities are not sent to an AI service.',
					'It never changes a plan until you tap Confirm change.'
				],
				shot: {
					src: 'habitup-ai',
					alt: 'AI Mate in HabitUp suggesting a small first step for reading',
					caption: 'AI Mate, running on the phone.'
				}
			},
			{
				id: 'comfort',
				group: 'Settings and privacy',
				title: 'Make the app comfortable',
				paragraphs: ['Open Profile to change how HabitUp looks and feels.'],
				list: [
					'Larger text, Reduce motion and Haptic feedback are under Comfort & accessibility.',
					'Island around the camera shows your next habit and focus timer while you use other apps. It appears only on some Android phones.',
					'AI communication style can be gentle, direct, playful or your own.',
					'Replay tutorial shows the practice tour again.'
				]
			},
			{
				id: 'privacy',
				group: 'Settings and privacy',
				title: 'Know where your data is',
				paragraphs: [
					'Your activities are saved on your phone and synced to your HabitUp account, so they are there when you change phones. A mate sees only what you choose to share.',
					'To remove everything, open Profile and tap Delete my account. This permanently deletes your activities and history.'
				],
				note: 'HabitUp shows ads. Where it applies, you can review your choices under Ad privacy choices.'
			},
			{
				id: 'problems',
				group: 'Help',
				title: 'Fix common problems',
				paragraphs: ['Try these first.'],
				list: [
					'An alarm did not ring: open Alarm sound & setup, tap Set up alarms, then Test alarm. Check the alarm volume and quiet hours too.',
					'An activity shows an older version: open Profile, then Pending changes, and tap Retry sync.',
					'An activity changed on two phones: in Pending changes, choose Keep my change or Use server version.',
					'An invitation code does not work: it may have expired or been used. Ask for a new one.',
					'The AI model cannot be downloaded: your phone may not have enough memory or free storage. Everything else still works.',
					'You forgot your password: tap Forgot password? on the sign-in page and open the link on the same phone.'
				]
			}
		],
		faq: [
			{
				q: 'What should I do when I miss a habit?',
				a: 'Make the next step smaller. Do a starter step or a 30-second version, move it to a better time, or take a planned rest day, then continue with your normal plan.'
			},
			{
				q: 'Is HabitUp free?',
				a: 'Yes. It is free and contains ads. An account is required.'
			},
			{
				q: 'Does HabitUp have a focus timer?',
				a: 'Yes. Each focus session has a countdown that you can pause or extend by five minutes.'
			},
			{
				q: 'Does a starter step keep my streak?',
				a: 'No. The streak counts full activities only. A starter step counts as a half in your consistency, and it is also shown as a starter save.'
			},
			{
				q: 'Can I build habits with a friend?',
				a: 'Yes. Connect with an invitation code, chat, focus together and choose what each mate can see.'
			},
			{
				q: 'Does HabitUp work offline?',
				a: 'Yes, for planning, check-ins and the focus timer. You need internet to sign in, sync, chat with a mate and download the AI model.'
			},
			{
				q: 'Is HabitUp available on iPhone?',
				a: 'Yes. HabitUp is made for iPhone and Android. Use the App Store or Google Play button on this page.'
			}
		]
	},

	decode: {
		path: '/apps/decode/',
		app: 'Decode',
		scene: 'decode',
		accent: '#8b7bff',
		ogImage: 'decode',
		updated: '2026-12-31',
		seoTitle: 'What Does This Text Mean? Decode App User Guide',
		seoDescription:
			'Not sure what a text means? The full Decode manual: read chat screenshots, separate facts from guesses and check your tone, with AI on your phone.',
		heading: 'What does this text mean? The complete Decode user guide',
		intro:
			'A short reply can mean ten things. Decode, the app I built, helps you separate what was said from what you assume, with AI that runs on your phone. This manual covers every tool, with the exact buttons to tap.',
		keywords: [
			'what does this text mean',
			'Decode app user guide',
			'text message analyzer',
			'tone checker app',
			'chat screenshot analyzer',
			'how to stop overthinking texts',
			'offline AI app'
		],
		category: 'User guide',
		schemaCategory: 'UtilitiesApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.decode', 'decode'),
		appStore: 'https://apps.apple.com/app/id6852392381',
		appStoreId: '6852392381',
		facts: [
			{ label: 'Guide covers', value: 'Version 1.0.2' },
			{ label: 'Price', value: 'Free, with optional Pro on Android' },
			{ label: 'Works on', value: 'Android 8+ and iPhone (iOS 15.5+)' },
			{ label: 'Account', value: 'Not needed' },
			{ label: 'AI model', value: 'Runs on the phone, about 4.3 GB' },
			{ label: 'Languages', value: 'English, Bangla and Banglish' }
		],
		sections: [
			{
				id: 'first-steps',
				group: 'Getting started',
				title: 'Set up Decode once',
				paragraphs: [
					'You do not need an account. The AI, Google’s Gemma 4, is a separate download, because it runs on your phone and not on a server.'
				],
				steps: [
					'Install Decode and take the short tour, or skip it.',
					'Open Settings, then On-device model.',
					'Connect to Wi-Fi and tap Download Gemma 4. You can keep using the app meanwhile.',
					'When it says Ready, Decode works offline, even in airplane mode.'
				],
				note: 'No room for the download? The guided Reality Check works without it. This guide describes version 1.0.2, so update the app if your screens look different.'
			},
			{
				id: 'phone',
				group: 'Getting started',
				title: 'Check if your phone can run the AI',
				paragraphs: ['Decode checks this for you and turns the download off if your phone cannot run it.'],
				list: [
					'Storage: about 4.3 GB free. Some slower phones skip the screenshot part and need about 3.4 GB.',
					'Memory: more than 6 GB, so usually a phone sold with 8 GB.',
					'Speed: on a slower phone, one result can take a minute or two.'
				]
			},
			{
				id: 'screens',
				group: 'Getting started',
				title: 'Find your way around',
				paragraphs: ['Decode has four tabs.'],
				list: [
					'Decode: all the tools, starting with a screenshot.',
					'History: the results you chose to save.',
					'Insights: summaries and timelines from entries you select.',
					'Settings: the AI model, privacy, app lock and your data.'
				],
				shot: {
					src: 'decode-home',
					alt: 'Decode text message analyzer home screen with the option to decode a screenshot',
					caption: 'Start with a screenshot, a message or a situation.'
				}
			},
			{
				id: 'screenshot',
				group: 'Understand a message',
				title: 'Analyze a chat screenshot',
				paragraphs: ['Decode never reads your screen by itself. You choose the picture.'],
				steps: [
					'Tap Choose screenshot and pick a picture of the chat.',
					'Crop it to the part that matters.',
					'Check the text. Correct wrong words, and tap a label to switch the speaker.',
					'Tick the box to confirm that you reviewed the text.',
					'Tap Decode screenshot.'
				],
				note: 'Take your time with step 3. If the app has the wrong speaker, the whole result can be wrong.'
			},
			{
				id: 'text',
				group: 'Understand a message',
				title: 'Paste a message or describe what happened',
				paragraphs: [
					'Tap Decode text to paste a message, or Situation to describe an event in your own words. A few sentences are enough.'
				],
				list: [
					'Add a little context is optional. Say what happened before, or what you worry it means.',
					'Who is this about? Choose relationship, work, friends, family or other.',
					'Decode may ask one or two short questions first. You can skip them.',
					'You can also share text or a picture from another app straight to Decode.'
				],
				shot: {
					src: 'decode-situation',
					alt: 'Describing a situation in the Decode app before analysis',
					caption: 'Describe the moment in your own words.'
				}
			},
			{
				id: 'result',
				group: 'Understand a message',
				title: 'Read the result',
				paragraphs: ['Every result keeps facts and guesses apart:'],
				list: [
					'What you described: only what was said or done.',
					'Possible explanations: each one says why it fits and where its limit is.',
					'Assumptions and unknowns: what nobody can know from the text.',
					'Relevant pattern: shown only when your text supports one.'
				],
				note: 'The explanations are not ranked and none is confirmed. If two of them fit equally well, that is your answer: ask the person.',
				shot: {
					src: 'decode-result',
					alt: 'Decode result separating what was said from possible explanations',
					caption: 'A fictional example: what was said, then possible explanations.'
				}
			},
			{
				id: 'facts-and-guesses',
				group: 'Think it through',
				title: 'Use Reality Check to sort facts from guesses',
				paragraphs: [
					'Take a reply like “ok, fine.” What you know is that two words arrived. That the person is annoyed is a guess. Reality Check helps you write that down. The guided version uses no AI and needs no download.'
				],
				steps: [
					'Tap Facts vs assumptions.',
					'Write what you saw, heard or read.',
					'Write what you are assuming, and what you still do not know.',
					'Add another possibility if you can think of one.',
					'Tap View my Reality Check.'
				],
				shot: {
					src: 'decode-reality',
					alt: 'Reality Check in the Decode app listing what was observed, assumed and unknown',
					caption: 'Observed, assumed and unknown, side by side.'
				}
			},
			{
				id: 'perspectives',
				group: 'Think it through',
				title: 'Look at it from more than one side',
				paragraphs: [
					'Tap Multiple Perspectives when you keep returning to one explanation. It shows neutral, harmless and worrying readings, each with the words that support it.',
					'If your text gives no reason for a worrying reading, Decode leaves it out.'
				]
			},
			{
				id: 'tone',
				group: 'Think it through',
				title: 'Check your tone before you send',
				paragraphs: ['Your own message can be misread too.'],
				steps: [
					'Tap Check a draft and paste what you want to send.',
					'Choose who it is about, and add context if it helps.',
					'Tap Check my tone.',
					'See which words shape the tone, then edit the message yourself.'
				],
				note: 'Decode does not rewrite your message or tell you whether to send it.',
				shot: {
					src: 'decode-draft',
					alt: 'Checking the tone of a draft message in the Decode app',
					caption: 'Checking a draft before sending.'
				}
			},
			{
				id: 'history',
				group: 'Save and look back',
				title: 'Save only what you want to keep',
				paragraphs: [
					'Nothing is kept unless you tap Save. Saved results are encrypted on your phone. Open History to search, filter by date or type, rename and delete them.',
					'If you learn more later, open the result and tap Add context. The original stays, and the new version is saved next to it.'
				]
			},
			{
				id: 'insights',
				group: 'Save and look back',
				title: 'Follow a situation over time',
				paragraphs: ['Open Insights to look at entries that belong together.'],
				list: [
					'Situation timelines: link entries about the same situation and see what changed.',
					'Summaries: choose at least three saved entries and see counts from their text.'
				],
				note: 'These are counts, not a verdict about a person or a relationship.'
			},
			{
				id: 'sharing',
				group: 'Save and look back',
				title: 'Share a result without sharing the chat',
				paragraphs: [
					'Tap Share on a result. The card holds one general insight, with no names, message text or screenshot. You see a preview before anything is sent.'
				],
				note: 'Copy works differently: it copies the full result, which may contain private details. The app warns you first.'
			},
			{
				id: 'privacy',
				group: 'Privacy and data',
				title: 'What stays on your phone',
				paragraphs: [
					'Your text, screenshots and results are processed on your phone. They are not sent to an AI company, and Decode has no ads.'
				],
				list: [
					'App lock: open Settings and use your fingerprint, face or passcode.',
					'Export history: saves a file with your entries. That file is not protected by the app.',
					'Delete all history: removes your saved entries from the phone.',
					'Feedback and reports are sent only after you see exactly what they contain.',
					'Account & sync is optional and off by default. It encrypts the entries you choose before upload.'
				],
				note: 'If you use sync, keep your recovery key safe. Nobody can recover it for you.'
			},
			{
				id: 'pro',
				group: 'Privacy and data',
				title: 'Free and Pro',
				paragraphs: [
					'On Android you get 10 free decodes a day, with every tool included. Decode Pro removes the limit. You can pay once or monthly, and Google Play shows the current price.',
					'On iPhone there is no Pro and no daily limit.'
				],
				note: 'The guided Reality Check does not use up your free decodes. If you change phones, tap Restore purchases.'
			},
			{
				id: 'limits',
				group: 'Help',
				title: 'What Decode cannot tell you',
				paragraphs: [
					'No app can read minds, and Decode does not claim to. AI can also be wrong. Use the result as a list of possibilities, and ask the person when the answer matters.',
					'If you may be in danger, do not wait for an analysis. Contact your local emergency service or someone you trust nearby.'
				]
			},
			{
				id: 'problems',
				group: 'Help',
				title: 'Fix common problems',
				paragraphs: ['Your draft stays in place when an analysis fails, so you can try again.'],
				list: [
					'The download stopped: open Settings, On-device model, and tap Resume download.',
					'The download does not start: connect to Wi-Fi or turn off Download on Wi-Fi only, and check your free storage.',
					'The app says the model is damaged: remove it in Settings and download it again.',
					'The screenshot was not read well: crop closer, or type the text yourself.',
					'The text is too long: shorten it and keep the part that worries you.',
					'It takes too long: use a shorter text, or the guided Reality Check.'
				]
			}
		],
		faq: [
			{
				q: 'Can an app tell me what a text really means?',
				a: 'No. An app can show possible explanations and point out what is unclear, but only the sender knows what they meant.'
			},
			{
				q: 'Does Decode work offline?',
				a: 'Yes. After you download the AI model once, about 4.3 GB, the analysis runs on your phone without internet.'
			},
			{
				q: 'Can I use Decode without the download?',
				a: 'Yes. The guided Reality Check works without the AI model.'
			},
			{
				q: 'Is Decode free?',
				a: 'Yes. On Android you get 10 free decodes a day, and Pro removes that limit. On iPhone there is no limit.'
			},
			{
				q: 'Can Decode read my chats by itself?',
				a: 'No. It has no access to your chat apps. It only reads the text or screenshot you choose.'
			},
			{
				q: 'Does Decode understand Bangla?',
				a: 'It is made to analyze English, Bangla and Banglish, and it can read English and Bangla screenshots. Check the text before you start, because any reader makes mistakes.'
			},
			{ q: 'Do I need an account?', a: 'No. An account is only for the optional encrypted sync.' },
			{
				q: 'Is Decode available on iPhone?',
				a: 'Yes. Decode is made for iPhone and Android. Use the App Store or Google Play button on this page.'
			}
		]
	}
};

export const mainPosts = [posts['pocket-hishab'], posts.habitup, posts.decode];

export const readingMinutes = (p: AppPost) => {
	const words = [
		p.intro,
		...p.sections.flatMap((s) => [s.title, ...s.paragraphs, ...(s.steps ?? []), ...(s.list ?? []), s.note ?? '']),
		...p.faq.flatMap((f) => [f.q, f.a])
	]
		.join(' ')
		.split(/\s+/).length;
	return Math.max(1, Math.round(words / 200));
};

const site = profile.website;
const person = { '@type': 'Person', '@id': `${site}/#person`, name: profile.name, url: `${site}/` };

export const postJsonLd = (p: AppPost) => {
	const url = site + p.path;
	const image = `${site}/images/projects/${p.ogImage}.jpg`;
	const stores = [p.playStore.split('&')[0], p.appStore].filter(Boolean);
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BlogPosting',
				'@id': `${url}#article`,
				headline: p.heading,
				description: p.seoDescription,
				image,
				inLanguage: 'en',
				keywords: p.keywords.join(', '),
				datePublished: POST_DATE,
				dateModified: p.updated ?? POST_DATE,
				author: person,
				publisher: person,
				mainEntityOfPage: url,
				about: { '@id': `${url}#app` }
			},
			{
				'@type': 'MobileApplication',
				'@id': `${url}#app`,
				name: p.app,
				description: p.seoDescription,
				applicationCategory: p.schemaCategory,
				operatingSystem: p.os,
				url,
				image,
				screenshot: p.sections.flatMap((s) => (s.shot ? [`${site}/images/apps/${s.shot.src}.webp`] : [])),
				installUrl: stores[0],
				sameAs: stores,
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
				author: person
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
					{ '@type': 'ListItem', position: 2, name: 'Apps', item: `${site}/apps/` },
					{ '@type': 'ListItem', position: 3, name: p.app, item: url }
				]
			},
			{
				'@type': 'FAQPage',
				'@id': `${url}#faq`,
				mainEntity: p.faq.map((f) => ({
					'@type': 'Question',
					name: f.q,
					acceptedAnswer: { '@type': 'Answer', text: f.a }
				}))
			}
		]
	};
};
