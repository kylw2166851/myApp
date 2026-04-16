
let data = [], total = 45;
for (let i = 0; i < 45; i++) {
    data.push({
        key: i + 1,
        name: `胡彦斌${i}`,
        age: 20 + i,
        address: `西湖区湖底公园${i + 1}号`,
    });
}

export default [
    //表格数据
    {
        url: '/api/getSkillTableData', // 接口路径
        method: 'post', // 请求方法
        response: () => { // 响应函数

            return {
                code: 0, // 状态码
                success: true,
                msg: '', // 消息
                data: {
                    data,
                    total
                } // 数据
            }
        }
    }
]
