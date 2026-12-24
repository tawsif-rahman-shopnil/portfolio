import { profile } from './resume';

export interface PostSection {
	id: string;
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
		seoTitle: 'Expense Tracker App in Taka (BDT) | Pocket Hishab',
		seoDescription:
			'Keep a daily hishab of income and expenses in taka. Add bKash, Nagad and bank SMS, set budgets and see where money goes. Free on Android and iPhone.',
		heading: 'How to keep a daily hishab: track income and expenses in taka',
		intro:
			'A daily hishab only works if it takes seconds to update. Here is a simple routine for tracking income and expenses in taka, and how Pocket Hishab, the free expense tracker I built, handles the slow parts.',
		keywords: [
			'expense tracker Bangladesh',
			'expense tracker in taka',
			'daily hishab app',
			'bKash expense tracker',
			'income and expense tracker BDT',
			'money manager Bangladesh'
		],
		category: 'Personal finance',
		schemaCategory: 'FinanceApplication',
		os: 'Android, iOS',
		playStore: play('com.mtrs.pocket_hishab', 'pocket-hishab'),
		appStore: PH_APP_STORE,
		appStoreId: '6759366572',
		facts: [
			{ label: 'Price', value: 'Free' },
			{ label: 'Works on', value: 'Android and iPhone (iOS 15+)' },
			{ label: 'Currency', value: 'Bangladeshi taka (BDT)' },
			{ label: 'App language', value: 'English' }
		],
		sections: [
			{
				id: 'daily-routine',
				title: 'Start with a two-minute routine',
				paragraphs: [
					'Most people stop tracking money because they try to rebuild a whole month from memory. Recording each expense when it happens is easier and more accurate.'
				],
				steps: [
					'Enter your opening balance: cash in hand, bank and mobile wallet.',
					'Add each expense right after you pay, with a category such as food, transport or bills.',
					'Add income on the day it arrives.',
					'Check the total once a week and change one thing.'
				],
				shot: {
					src: 'pocket-hishab-add',
					alt: 'Adding an expense in Pocket Hishab with amount in taka, category and payment method',
					caption: 'Amount, category and payment method on one screen.'
				}
			},
			{
				id: 'sms',
				title: 'Add bKash, Nagad and bank transactions from SMS',
				paragraphs: [
					'Mobile wallets and banks already text you about most transactions. On Android, and only with your permission, Pocket Hishab can turn those messages from bKash, Nagad, Rocket and many banks into income and expense entries. Anything unclear waits for you to review it.',
					'On iPhone, apps cannot read your messages. You can paste a transaction SMS instead, or set up an Apple Shortcuts automation.'
				],
				note: 'The text of transaction messages is processed by Google Gemini to find the amount, type and date. If you prefer not to share it, leave SMS access off and add entries by hand.'
			},
			{
				id: 'where-money-goes',
				title: 'See where your money goes',
				paragraphs: [
					'Once a few weeks are recorded, patterns are easier to see than in a notebook. The app adds up your income, expenses and balance, then shows spending by week, month or year.',
					'Look at the two largest categories first. A small cut there saves more than tracking every cup of tea.'
				],
				shot: {
					src: 'pocket-hishab-stats',
					alt: 'Monthly spending trend chart in the Pocket Hishab expense tracker',
					caption: 'Spending trend for the month.'
				}
			},
			{
				id: 'budget',
				title: 'Set a budget and build a saving habit',
				paragraphs: [
					'A budget is a limit you pick before you spend. Start with one category, keep it realistic and adjust it next month.'
				],
				list: [
					'Keep cash, bank and mobile wallets separate, so a transfer is not counted as spending.',
					'Follow your saving score and earn badges as you improve.',
					'Read AI insights that point out overspending and chances to save. They use summarized totals and are not financial advice.'
				],
				shot: {
					src: 'pocket-hishab-home',
					alt: 'Pocket Hishab home screen with balance, income and expenses in taka',
					caption: 'Balance, income and expenses at a glance.'
				}
			},
			{
				id: 'privacy',
				title: 'Keep your records private',
				paragraphs: [
					'You can lock the app with a PIN, fingerprint or face unlock. Data is encrypted while it is sent, and you can ask for it to be deleted at any time.'
				]
			}
		],
		faq: [
			{
				q: 'What does hishab mean?',
				a: 'Hishab is the Bangla word for accounts or calculation. A daily hishab is a record of what you earn and spend.'
			},
			{
				q: 'What is a simple way to track expenses in Bangladesh?',
				a: 'Record each expense in taka when you pay, give it a category, and review the totals once a week. A notebook, a spreadsheet or an app such as Pocket Hishab can all work.'
			},
			{
				q: 'Does Pocket Hishab work with bKash and Nagad?',
				a: 'It can read transaction SMS from bKash, Nagad, Rocket and many banks on Android if you allow it. It does not connect to your wallet account and is not affiliated with these companies.'
			},
			{
				q: 'Is Pocket Hishab available on iPhone?',
				a: 'Yes. It is free on the App Store and on Google Play.'
			},
			{
				q: 'Does it give financial advice?',
				a: 'No. The insights are for awareness and motivation only.'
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
			'Missed a habit? Make the next step smaller. A practical guide to habits on hard days, with HabitUp, a free Android habit tracker and focus timer.',
		heading: 'How to keep a habit going when the day falls apart',
		intro:
			'Habit plans usually fail on busy days, not good ones. Here is a practical way to plan for both, and how HabitUp, the Android habit tracker I built, helps you take a smaller step instead of giving up.',
		keywords: [
			'habit tracker app',
			'daily routine planner',
			'focus timer app',
			'habit tracker for Android',
			'how to get back on track with habits',
			'accountability partner app'
		],
		category: 'Habits and focus',
		schemaCategory: 'HealthApplication',
		os: 'Android',
		playStore: play('com.mtrs.habit_ai', 'habitup'),
		facts: [
			{ label: 'Price', value: 'Free, contains ads' },
			{ label: 'Works on', value: 'Android' },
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
				]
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
					'If you work better with someone, connect with an accountability mate using a short invitation code and choose which updates to share.'
				]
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
				a: 'Yes. It is free on Google Play and contains ads. An account is required.'
			},
			{ q: 'Is HabitUp available on iPhone?', a: 'Not at the moment. HabitUp is on Android.' }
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
			'Not sure what a text means? Separate facts from guesses, check your tone before sending, and analyze chat screenshots with offline AI on Android.',
		heading: 'What does this text mean? How to read a message without guessing',
		intro:
			'A short reply can mean ten things. Here is a simple method for reading a confusing message, and how Decode, the Android app I built, helps you apply it with AI that runs on your phone.',
		keywords: [
			'what does this text mean',
			'text message analyzer',
			'tone checker app',
			'chat screenshot analyzer',
			'how to stop overthinking texts',
			'offline AI app Android'
		],
		category: 'Communication',
		schemaCategory: 'UtilitiesApplication',
		os: 'Android',
		playStore: play('com.mtrs.decode', 'decode'),
		facts: [
			{ label: 'Price', value: 'Free, with in-app purchases' },
			{ label: 'Works on', value: 'Android' },
			{ label: 'Account', value: 'Not needed for core tools' },
			{ label: 'AI model', value: 'Runs on the phone, about 3.35 GB' }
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
					'Private messages should not need to go to an AI server. Decode’s analysis runs offline on supported devices, using a model of about 3.35 GB that you download once in Settings.',
					'Results you save are kept in encrypted history on your device. You can export or delete that history.'
				],
				shot: {
					src: 'decode-situation',
					alt: 'Describing a situation in Decode for offline AI analysis',
					caption: 'Describe what happened in your own words.'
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
				a: 'Yes. AI analysis runs offline on supported devices after a one-time model download of about 3.35 GB.'
			},
			{
				q: 'Can I use Decode without the download?',
				a: 'Yes. The guided Reality Check works without the model.'
			},
			{ q: 'Do I need an account?', a: 'No. The core tools work without an account.' },
			{ q: 'Is Decode available on iPhone?', a: 'Not at the moment. Decode is on Android.' }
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
				dateModified: POST_DATE,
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
