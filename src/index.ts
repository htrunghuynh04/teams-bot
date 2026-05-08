import 'dotenv/config';
import * as restify from 'restify';
import { BotFrameworkAdapter } from 'botbuilder';
import { PolicyBot } from './bot';

const adapter = new BotFrameworkAdapter({
  appId: process.env.MICROSOFT_APP_ID,
  appPassword: process.env.MICROSOFT_APP_PASSWORD,
  channelAuthTenant: process.env.MICROSOFT_APP_TENANT_ID,
});

adapter.onTurnError = async (context, error) => {
  console.error('[onTurnError]', error);
  await context.sendActivity('Đã xảy ra lỗi. Vui lòng thử lại sau.');
};

const bot = new PolicyBot(adapter);

const server = restify.createServer();
server.use(restify.plugins.bodyParser());

server.listen(process.env.PORT || 3978, () => {
  console.log(`PolicyBot đang chạy tại port ${process.env.PORT || 3978}`);
});

server.post('/api/messages', (req, res, next) => {
  adapter.processActivity(req, res, async (context) => {
    await bot.run(context);
  }).then(() => next(false)).catch(next);
});
