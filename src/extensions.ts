import { app } from '@wix/astro/builders';

import signInWidget from './extensions/site/widgets/sign-in-widget/sign-in-widget.extension.ts';

export default app().use(signInWidget);
