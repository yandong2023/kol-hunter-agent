// 暂时先不用外部 API，返回一个可用的占位画像，方便验证输出结构。
export async function buildProductProfile(productName, productUrl) {
    return {
        productName,
        productUrl,
        oneLiner: `${productName} 的一句话介绍（demo，占位文本）`,
        categories: ['AI 工具', 'SaaS', 'Productivity'],
        targetUsers: ['独立开发者', 'SaaS 创始人', '产品经理'],
        painPoints: ['获客难', '缺少灵感来源', '信息过载'],
        keywords: ['AI', 'SaaS', 'growth', 'indie-hacker']
    };
}
