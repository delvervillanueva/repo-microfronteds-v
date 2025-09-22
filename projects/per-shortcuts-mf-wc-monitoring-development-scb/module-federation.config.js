const path = require('path');
const {
  withModuleFederationPlugin,
  shareAll,
  SharedMappings,
} = require('@angular-architects/module-federation/webpack');

const sharedMappings = new SharedMappings();
sharedMappings.register(path.join(__dirname, '../../tsconfig.base.json'), [
  '@shared/ui',
]);

module.exports = withModuleFederationPlugin({
  name: 'per-shortcuts-mf-wc-monitoring-development-scb',
  filename: 'remoteEntry.js',
  exposes: {
    './Routes':
      './projects/per-shortcuts-mf-wc-monitoring-development-scb/src/app/remote-entry.routes.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    ...sharedMappings.getDescriptors(),
  },
  sharedMappings,
});
