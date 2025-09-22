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
  name: 'per-shortcuts-mf-wc-shell-development-scb',
  remotes: {
    onboarding:
      'per-shortcuts-mf-wc-onboarding-development-scb@http://localhost:4201/remoteEntry.js',
    otp: 'per-shortcuts-mf-wc-otp-development-scb@http://localhost:4202/remoteEntry.js',
    monitoring:
      'per-shortcuts-mf-wc-monitoring-development-scb@http://localhost:4203/remoteEntry.js',
    identity:
      'per-shortcuts-mf-wc-identity-development-scb@http://localhost:4204/remoteEntry.js',
  },
  exposes: {},
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    ...sharedMappings.getDescriptors(),
  },
  sharedMappings,
});
