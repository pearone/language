import Wos from '@dpd/wos';
import { updateNacosConfig } from '@dpdfe/commons';
import { execSync } from 'child_process';
import fs from 'fs';
import hasha from 'hasha';
import path from 'path';
import { nacos_config } from './env-config.js';

const publish_config = fs.readFileSync('/tmp/publish-env.txt').toString();
const bucket = 'xinghetest';
const build_path = '/tmp/language-tmp';

execSync(
    `rm -rf ${build_path} && mkdir -p ${build_path} && cp -rf ./dist/ ${build_path}`,
);

// 以下参数，通过环境变量配置，见 wos 平台申请成功后的邮件通知
const config = {
    app_id: process.env.WOS_APP_ID,
    secret_id: process.env.WOS_SECRET_ID,
    token_server: process.env.WOS_TOKEN_SERVER || 'token.wos.58dns.org',
    host_name: process.env.WOS_HOST_NAME || 'prod12.wos.58dns.org',
    bucket: bucket,
    ttl_hours: 0,
};

const wos = new Wos.default(config);

/**
 * 上传
 *
 * @param filepath - 文件路径
 */
async function upload(filepath) {
    const res = await wos.upload(filepath, true);
    const file_hash = await hasha.fromFile(filepath, {algorithm: 'md5'});

    if (res.success) {
        console.log(`文件：${filepath}\n成功：${res.data['access_url']}\n`);

        const url = res.data['access_url'];

        const config = nacos_config[publish_config];
        const nacos_res = await updateNacosConfig(
            config.online_data_id,
            config.group,
            url,
            file_hash,
        );
        if (nacos_res) {
            console.log(`js文件已更新\n`);
        }
    } else {
        console.log(`抱歉！文件上传失败：${filepath}`);
        console.log(res);
        console.log(
            '有文件上传错误，且程序没有上传 index.html，不会影响已有业务',
        );
        process.exit(1);
    }

    return res;
}

/**
 * 生成index入口文件
 */
function genIndexFile(wos_umd_url, index_file_path) {
    fs.writeFileSync(index_file_path, `import("${wos_umd_url}")`);
}

/**
 * 发布
 *
 */
async function publish() {
    const umd_path = `${build_path}/workers/${nacos_config[publish_config].type}-worker.js`;

    const file_hash = await hasha.fromFile(umd_path, {
        algorithm: 'md5',
    });

    const target_path =
        `${build_path}/workers/${publish_config}-worker_${file_hash}.js`.toLowerCase();

    try {
        fs.symlinkSync(path.resolve(umd_path), target_path);
    } catch (e) {
        // Handle the error here if needed
    }

    await upload(target_path);

    // 备份到 release 目录，方便回滚
    execSync(`mkdir -p release`);

    console.log('恭喜！全部文件已成功发布到 WOS 和 CDN');
    console.log('注意：CDN 需要 1 分钟才会生效，请耐心等待。');
}

publish();
