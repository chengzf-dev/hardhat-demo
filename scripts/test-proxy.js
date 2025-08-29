const https = require('https');
const http = require('http');
const { HttpsProxyAgent } = require('https-proxy-agent');
const { HttpProxyAgent } = require('http-proxy-agent');

async function testProxy() {
  console.log('=== 代理配置测试 ===');
  
  // 检查环境变量
  console.log('\n1. 检查代理环境变量:');
  console.log('HTTP_PROXY:', process.env.HTTP_PROXY || '未设置');
  console.log('HTTPS_PROXY:', process.env.HTTPS_PROXY || '未设置');
  
  // 测试不使用代理的请求
  console.log('\n2. 测试直连访问 (不使用代理):');
  try {
    await testRequest('https://api.etherscan.io/api?module=stats&action=ethsupply&apikey=2bef1fe43e6948e8b10d67f6d040d4c9');
    console.log('✅ 直连访问成功');
  } catch (error) {
    console.log('❌ 直连访问失败:', error.message);
  }
  
  // 测试使用代理的请求
  if (process.env.HTTPS_PROXY) {
    console.log('\n3. 测试代理访问:');
    try {
      const agent = new HttpsProxyAgent(process.env.HTTPS_PROXY);
      await testRequest('https://api.etherscan.io/api?module=stats&action=ethsupply&apikey=2bef1fe43e6948e8b10d67f6d040d4c9', agent);
      console.log('✅ 代理访问成功');
    } catch (error) {
      console.log('❌ 代理访问失败:', error.message);
    }
  } else {
    console.log('\n3. 跳过代理测试 (未设置 HTTPS_PROXY)');
  }
  
  // 测试 Infura 连接
  console.log('\n4. 测试 Infura 连接:');
  try {
    const infuraUrl = process.env.SEPOLIA_URL || 'https://sepolia.infura.io/v3/demo';
    const agent = process.env.HTTPS_PROXY ? new HttpsProxyAgent(process.env.HTTPS_PROXY) : undefined;
    await testRequest(infuraUrl, agent, 'POST', JSON.stringify({
      jsonrpc: '2.0',
      method: 'eth_blockNumber',
      params: [],
      id: 1
    }));
    console.log('✅ Infura 连接成功');
  } catch (error) {
    console.log('❌ Infura 连接失败:', error.message);
  }
}

function testRequest(url, agent, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      method,
      timeout: 10000,
      headers: {
        'User-Agent': 'Hardhat-Test/1.0'
      }
    };
    
    if (agent) {
      options.agent = agent;
    }
    
    if (data) {
      options.headers['Content-Type'] = 'application/json';
      options.headers['Content-Length'] = Buffer.byteLength(data);
    }
    
    const req = https.request(url, options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(responseData);
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${res.statusMessage}`));
        }
      });
    });
    
    req.on('error', reject);
    req.on('timeout', () => {
      req.destroy();
      reject(new Error('请求超时'));
    });
    
    if (data) {
      req.write(data);
    }
    
    req.end();
  });
}

// 运行测试
testProxy()
  .then(() => {
    console.log('\n=== 测试完成 ===');
    process.exit(0);
  })
  .catch((error) => {
    console.error('测试失败:', error);
    process.exit(1);
  });