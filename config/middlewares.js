module.exports = [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  {
    name: 'strapi::cors',
    config: {
      origin: ['http://localhost:3000'], // your frontend
      headers: [
        'Content-Type',
        'Authorization',
        'Origin',
        'Accept',
        'x-region-id',   // ✅ ADD THIS
        'x-tenant-id',   // ✅ ADD THIS
        'x-node-slug'
      ],
    },
  },
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::query',
  {
    name: 'strapi::body',
    config: {
      includeUnparsed: true, // Include raw body in ctx.request.rawBody
    },
  },
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
