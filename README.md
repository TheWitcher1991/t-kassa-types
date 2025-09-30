# T-Kassa TypeScript typings

TypeScript typings for t-kassa sdk. See https://developer.tbank.ru/eacq/intro

## Usage

### Install the t-kassa sdk

Using script tag

```html
<script src="https://integrationjs.tbank.ru/integration.js" async></script>
```

Or use a dynamic connection

```typescript
loadDynamicScript({
  id: 't-kassa-script',
  src: 'https://integrationjs.tbank.ru/integration.js',
  callback: initTKassa,
})
```