/* eslint valid-jsdoc: "off" */

'use strict';
const NodeMediaServer = require('node-media-server');
/**
 * @param {Egg.EggAppInfo} appInfo app info
 */
module.exports = appInfo => {
  /**
   * built-in config
   * @type {Egg.EggAppConfig}
   **/
  const config = exports = {};

  // use for cookie sign key, should change to your own and keep security
  config.keys = appInfo.name + '_1604219570493_5741';

  // add your middleware config here
  config.middleware = ['errorHandler', 'auth','adminAuth','adminSidebar']

  config.auth = {
    match: ['/api/live/create', '/api/logout', '/api/user/info', '/api/live/changestatus'],
  }

  config.webUrl = 'http://127.0.0.1:7001'
  // add your user config here
  config.adminAuth = {
    ignore: ['/api', '/admin/login', '/admin/loginevent'],
  }
  config.adminSidebar = {
    ignore: ['/api', '/admin/login', '/admin/loginevent', '/public'],
  }

  const userConfig = {
    // myAppName: 'egg',
  };

  config.security = {
    // 关闭 csrf
    csrf: {
      headerName: 'x-csrf-token',
      ignore: (ctx) => {
        return ctx.request.url.startsWith('/api')
      },
    },
    // 跨域白名单
    // domainWhiteList: ['http://localhost:3000'],
  };
  // 允许跨域的方法
  config.cors = {
    origin: '*',
    allowMethods: 'GET, PUT, POST, DELETE, PATCH',
  };


  config.sequelize = {
    dialect: 'mysql',
    host: process.env.DB_HOST || '127.0.0.1',
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: 3306,
    database: 'live_stream',
    // 中国时区
    timezone: '+08:00',
    define: {
      // 取消数据表名复数
      freezeTableName: true,
      // 自动写入时间戳 created_at updated_at
      timestamps: true,
      // 字段生成软删除时间戳 deleted_at
      // paranoid: true,
      createdAt: 'created_time',
      updatedAt: 'updated_time',
      // deletedAt: 'deleted_time',
      // 所有驼峰命名格式化
      underscored: true,
    },
  };


  config.valparams = {
    locale: 'zh-cn',
    throwError: true,
  };


  config.crypto = {
    secret: process.env.CRYPTO_SECRET || 'change-me',
  };


  config.jwt = {
    secret: process.env.JWT_SECRET || 'change-me',
  };


  // redis存储
  config.redis = {
    client: {
      port: 6379, // Redis port
      host: process.env.REDIS_HOST || '127.0.0.1', // Redis host
      password: process.env.REDIS_PASSWORD || '',
      db: 2,
    },
  };

  // 流媒体配置
  config.mediaServer = {
    rtmp: {
      port: 23480,
      chunk_size: 60000,
      gop_cache: true,
      ping: 30,
      ping_timeout: 60
    },
    http: {
      port: 23481,
      allow_origin: '*'
    },
    auth: {
      play: true,
      publish: true,
      secret: process.env.MEDIA_SERVER_SECRET || 'change-me',
    },
  };
  var nms = new NodeMediaServer(config.mediaServer)
  nms.run();


  config.io = {
    init:{
      wsEngine:'ws',
    },
    namespace:{
      '/':{
        connectionMiddleware:[],
        packetMiddleware:[],
      },
    },
    redis:{
      host:process.env.REDIS_HOST || '127.0.0.1',
      port:6379,
      db:0,
    }
  }

  config.view = {
    mapping: {
      '.html': 'nunjucks',
    },
  };

  //session配置
  config.session = {
    renew: true,
    key: process.env.SESSION_KEY || 'live_session',
    maxAge: 24 * 3600 * 1000 * 30, // 1 天
    httpOnly: true,
    encrypt: true,
  }

  //文件上传配置
  config.multipart = {
    fileSize: '50mb',
    mode: 'stream',
    fileExtensions: [
      '.xls',
      '.txt',
      '.jpg',
      '.JPG',
      '.png',
      '.PNG',
      '.gif',
      '.GIF',
      '.jpeg',
      '.JPEG',
    ], //上传的文件格式
  }

  return {
    ...config,
    ...userConfig,
  };
};
