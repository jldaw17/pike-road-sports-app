const { AndroidConfig, withStringsXml } = require('expo/config-plugins');

module.exports = (config, displayName) =>
  withStringsXml(config, (config) => {
    config.modResults = AndroidConfig.Strings.setStringItem(
      [AndroidConfig.Resources.buildResourceItem({ name: 'app_name', value: displayName })],
      config.modResults
    );
    return config;
  });
