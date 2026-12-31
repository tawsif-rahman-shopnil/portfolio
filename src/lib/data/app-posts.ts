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
		seoTitle: 'Habit Tracker, Routine Planner & Focus Timer | HabitUp',
		seoDescription:
			'Missed a habit? Make the next step smaller. A practical guide to habits on hard days, with HabitUp, a free habit tracker and focus timer.',
		heading: 'How to keep a habit going when the day falls apart',
		intro:
			'Habit plans usually fail on busy days, not good ones. Here is a practical way to plan for both, and how HabitUp, the habit tracker I built, helps you take a smaller step instead of giving up.',
		keywords: [
			'habit tracker app',
			'daily routine planner',
			'focus timer app',
			'habit tracker for Android and iPhone',
			'how to get back on track with habits',
			'accountability partner app'
		],
		category: 'Habits and focus',
		schemaCategory: 'HealthApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.habit_ai', 'habitup'),
		appStore: 'https://apps.apple.com/app/id6852385347',
		appStoreId: '6852385347',
		facts: [
			{ label: 'Price', value: 'Free, contains ads' },
			{ label: 'Works on', value: 'Android and iPhone (iOS 15+)' },
			{ label: 'Account', value: 'Required' },
			{ label: 'App language', value: 'English' }
		],
		sections: [
			{
				id: 'two-versions',
				title: 'Give every habit two versions',
				paragraphs: [
					'Decide on the full version and a starter step before you need them. If the habit is reading for 25 minutes, the starter step might be one paragraph. On a hard day you already know what to do.'
				],
				steps: [
					'Write down the full activity and how long it takes.',
					'Pick a starter step you could do when tired.',
					'Choose a time and a reminder that fit your real day.',
					'Record which version you did, honestly.'
				],
				shot: {
					src: 'habitup-today',
					alt: 'HabitUp habit tracker showing today’s planned habits and progress',
					caption: 'Habits, routines and one-time tasks for today.'
				}
			},
			{
				id: 'rescue-ladder',
				title: 'Use the Rescue Ladder when you miss a plan',
				paragraphs: [
					'Missing once is normal. What matters is the next choice. HabitUp calls its set of smaller choices the Rescue Ladder:'
				],
				list: [
					'Do your starter step.',
					'Try a 30-second micro step.',
					'Move the activity to a better time.',
					'Take a planned rest day.'
				],
				shot: {
					src: 'habitup-rescue',
					alt: 'Rescue Ladder in the HabitUp app offering smaller steps for a missed habit',
					caption: 'Smaller choices for a hard day.'
				}
			},
			{
				id: 'focus-timer',
				title: 'Focus on one thing with a timer',
				paragraphs: [
					'A countdown gives a task a clear start and end. Start a focus session, pause if you need a break, or add five minutes to keep going.',
					'When it ends, HabitUp asks what you actually did. The timer never marks a habit complete by itself.'
				],
				shot: {
					src: 'habitup-focus',
					alt: 'Focus timer in the HabitUp app counting down a 25 minute reading session',
					caption: 'A 25-minute focus session.'
				}
			},
			{
				id: 'progress',
				title: 'Measure consistency, not perfection',
				paragraphs: [
					'A single long streak hides a lot. HabitUp shows consistency, streaks and activity history over 7, 30 or 90 days, and records full activities and smaller efforts separately.'
				],
				shot: {
					src: 'habitup-progress',
					alt: 'HabitUp progress screen with 30 day habit consistency',
					caption: 'Consistency over 30 days.'
				}
			},
			{
				id: 'together',
				title: 'Get reminders, and a little support',
				paragraphs: [
					'Set alarms with your own ringtone or music, snooze for 15 minutes when needed and use quiet hours for rest. Alarm delivery depends on your phone’s settings and permissions.',
					'If you work better with someone, connect with an accountability mate using a short invitation code and choose which updates to share.',
					'From version 2.0.2, each mate has a chat where you can cheer each other on or focus together. An optional AI Mate can also suggest a small next step. It runs on supported phones after a one-time download, so that chat is not sent to an AI service.'
				],
				shot: {
					src: 'habitup-mate',
					alt: 'Chat with an accountability mate in the HabitUp habit tracker',
					caption: 'A chat with an accountability mate.'
				}
			}
		],
		faq: [
			{
				q: 'What should I do when I miss a habit?',
				a: 'Make the next step smaller. Do a starter step or a 30-second version, move it to a better time, or take a planned rest day, then continue with your normal plan.'
			},
			{
				q: 'Does HabitUp have a focus timer?',
				a: 'Yes. Each focus session has a countdown timer that you can pause or extend.'
			},
			{
				q: 'Can I build habits with a friend?',
				a: 'Yes. Connect with an accountability mate using an invitation code and choose what to share.'
			},
			{
				q: 'Is HabitUp free?',
				a: 'Yes. It is free and contains ads. An account is required.'
			},
			{ q: 'Is HabitUp available on iPhone?', a: 'Yes. HabitUp is made for iPhone and Android. Use the App Store or Google Play button on this page.' }
		]
	},

	decode: {
		path: '/apps/decode/',
		app: 'Decode',
		scene: 'decode',
		accent: '#8b7bff',
		ogImage: 'decode',
		seoTitle: 'What Does This Text Mean? Offline AI App | Decode',
		seoDescription:
			'Not sure what a text means? Separate facts from guesses, check your tone before sending, and analyze chat screenshots with offline AI on your phone.',
		heading: 'What does this text mean? How to read a message without guessing',
		intro:
			'A short reply can mean ten things. Here is a simple method for reading a confusing message, and how Decode, the app I built, helps you apply it with AI that runs on your phone.',
		keywords: [
			'what does this text mean',
			'text message analyzer',
			'tone checker app',
			'chat screenshot analyzer',
			'how to stop overthinking texts',
			'offline AI app'
		],
		category: 'Communication',
		schemaCategory: 'UtilitiesApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.decode', 'decode'),
		appStore: 'https://apps.apple.com/app/id6852392381',
		appStoreId: '6852392381',
		facts: [
			{ label: 'Price', value: 'Free, with in-app purchases' },
			{ label: 'Works on', value: 'Android and iPhone' },
			{ label: 'Account', value: 'Not needed for core tools' },
			{ label: 'AI model', value: 'Runs on the phone, about 4.3 GB' }
		],
		sections: [
			{
				id: 'facts-and-guesses',
				title: 'Separate what was said from what you assume',
				paragraphs: [
					'Take a reply like “ok, fine.” What you know is that two words arrived. That the person is annoyed is a guess. It may be right, but it is still a guess.'
				],
				steps: [
					'Write down exactly what was said or done.',
					'List what you are assuming about it.',
					'Note what you do not know yet.',
					'Decide whether a simple question would settle it.'
				],
				note: 'Decode calls this a Reality Check. The guided version works without downloading the AI model.'
			},
			{
				id: 'screenshot',
				title: 'Analyze a chat screenshot',
				paragraphs: [
					'Choose a screenshot, crop it to the part that matters, then review and correct the extracted text. Only then does Decode suggest possible explanations and show what is still unclear.',
					'You can also paste a message or describe a situation. Adding context, such as whether it is about work or family, helps you compare explanations.'
				],
				shot: {
					src: 'decode-home',
					alt: 'Decode text message analyzer home screen with the option to decode a screenshot',
					caption: 'Start with a screenshot, a message or a situation.'
				}
			},
			{
				id: 'tone',
				title: 'Check your tone before you send',
				paragraphs: [
					'The same problem works in reverse: your message can be misread too. Paste a draft to see how its wording might come across in an everyday or work conversation, then edit it yourself.'
				],
				shot: {
					src: 'decode-draft',
					alt: 'Checking the tone of a draft message in the Decode app',
					caption: 'Checking a draft before sending.'
				}
			},
			{
				id: 'offline-ai',
				title: 'Why the AI runs on your phone',
				paragraphs: [
					'Private messages should not need to go to an AI server. Decode’s analysis runs offline on supported devices, using a model of about 4.3 GB that you download once.',
					'Results you save are kept in encrypted history on your device. You can export or delete that history.'
				],
				shot: {
					src: 'decode-result',
					alt: 'Decode result separating what was said from possible explanations',
					caption: 'A fictional example: what was said, then possible explanations.'
				}
			},
			{
				id: 'limits',
				title: 'What an app cannot tell you',
				paragraphs: [
					'No app can read minds, and Decode does not claim to. It offers possible explanations, not certainty. When the answer matters, asking the person is still the best tool.'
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
				a: 'Yes. AI analysis runs offline on supported devices after a one-time model download of about 4.3 GB.'
			},
			{
				q: 'Can I use Decode without the download?',
				a: 'Yes. The guided Reality Check works without the model.'
			},
			{ q: 'Do I need an account?', a: 'No. The core tools work without an account.' },
			{ q: 'Is Decode available on iPhone?', a: 'Yes. Decode is made for iPhone and Android. Use the App Store or Google Play button on this page.' }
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
