import { extensions } from '@wix/astro/builders';

export default extensions.customElement({
  id: '709bb007-2602-4ff3-9ace-5906eb13170a',
  name: 'Sign In Widget',
  width: {
    defaultWidth: 450,
    allowStretch: true
  },
  height: {
    defaultHeight: 250
  },
  installation: {
    autoAdd: true
  },
  presets: [
    {
      id: '3613431d-dc9e-4040-b21d-2e6b338a3c8d',
      thumbnailUrl: '{{BASE_URL}}/sign-in-widget-thumbnail.png',
      name: 'Sign In Widget',
    },
  ],
  tagName: 'sign-in-widget',
  element: './extensions/site/widgets/sign-in-widget/sign-in-widget.tsx',
  settings: './extensions/site/widgets/sign-in-widget/sign-in-widget.panel.tsx',
});
