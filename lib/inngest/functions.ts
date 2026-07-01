import {inngest} from "@/lib/inngest/client";
import {NEWS_SUMMARY_EMAIL_PROMPT, PERSONALIZED_WELCOME_EMAIL_PROMPT} from "@/lib/inngest/prompts";
import {sendNewsSummaryEmail, sendWelcomeEmail} from "@/lib/nodemailer";
import {getAllUsersForNewsEmail} from "@/lib/actions/user.actions";
import { getWatchlistSymbolsByEmail } from "@/lib/actions/watchlist.actions";
import { getNews } from "@/lib/actions/finnhub.actions";
import { getFormattedTodayDate } from "@/lib/utils";
import { GoogleGenerativeAI } from "@google/generative-ai";


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const generateText = async (prompt: string) => {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
    const result = await model.generateContent(prompt);
    return result.response.text();
}

export const sendSignUpEmail = inngest.createFunction(
    { 
        id: 'sign-up-email',
        triggers: [{ event: 'app/user.created' }]
    },
    async ({ event, step }) => {
        const introText = await step.run('generate-welcome-intro', async () => {
            const userProfile = `
                - Country: ${event.data.country}
                - Investment goals: ${event.data.investmentGoals}
                - Risk tolerance: ${event.data.riskTolerance}
                - Preferred industry: ${event.data.preferredIndustry}
            `
            const prompt = PERSONALIZED_WELCOME_EMAIL_PROMPT.replace('{{userProfile}}', userProfile)
            
            try {
                return await generateText(prompt);
            } catch {
                return 'Thanks for joining Signalist. You now have the tools to track markets and make smarter moves.'
            }
        })

        await step.run('send-welcome-email', async () => {
            const { data: { email, name } } = event;
            return await sendWelcomeEmail({ email, name, intro: introText });
        })

        return { success: true, message: 'Welcome email sent successfully' }
    }
)

export const sendDailyNewsSummary = inngest.createFunction(
    { 
        id: 'daily-news-summary',
        triggers: [
            { event: 'app/send.daily.news' },
            { cron: '0 12 * * *' }
        ]
    },
    async ({ step }) => {
        const users = await step.run('get-all-users', getAllUsersForNewsEmail)

        if(!users || users.length === 0) return { success: false, message: 'No users found for news email' };

        const results = await step.run('fetch-user-news', async () => {
            const perUser: Array<{ user: UserForNewsEmail; articles: MarketNewsArticle[] }> = [];
            for (const user of users as UserForNewsEmail[]) {
                try {
                    const symbols = await getWatchlistSymbolsByEmail(user.email);
                    let articles = await getNews(symbols);
                    articles = (articles || []).slice(0, 6);
                    if (!articles || articles.length === 0) {
                        articles = await getNews();
                        articles = (articles || []).slice(0, 6);
                    }
                    perUser.push({ user, articles });
                } catch (e) {
                    console.error('daily-news: error preparing user news', user.email, e);
                    perUser.push({ user, articles: [] });
                }
            }
            return perUser;
        });

        const userNewsSummaries: { user: UserForNewsEmail; newsContent: string | null }[] = [];

        for (const {user,articles } of results) {
            const newsContent = await step.run(`summarize-news-${user.email}`, async () => {
                try {
                    const prompt = NEWS_SUMMARY_EMAIL_PROMPT.replace('{{newsData}}', JSON.stringify(articles, null, 2));
                    return await generateText(prompt);
                } catch {
                    return null;
                }
            });
            userNewsSummaries.push({ user, newsContent });
        }

        await step.run('send-news-emails', async () => {
            await Promise.all(
                userNewsSummaries.map(async ({ user, newsContent }) => {
                    if (!newsContent) return false;
                    return await sendNewsSummaryEmail({ email: user.email, date: getFormattedTodayDate(), newsContent })
                })
            )
        })

        return { success: true, message: 'Daily news summary emails sent successfully' }
    }
)