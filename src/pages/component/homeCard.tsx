import React, { useState, useEffect } from 'react'
import './homeCard.less'
import DigitalRoll from '../component/numberAmi';
import LineChart from '../component/linecharts';

// 正确写法
interface HomeCardProps {
    tabAct: number;
    time: string[];
}

export default function homeCard({ tabAct, time }: HomeCardProps) {
    const [card, setCard] = useState([
        { key: 'curVal', title: '实时售卖金额', num: 50060.21, unit: '元', isVis: true, isDecimal: true, color: '#2f86eb' },
        { key: 'orderNum', title: '订单量', num: 15925, unit: '单', isVis: true, isDecimal: false, color: '#ff7d00' },
        { key: 'userNum', title: '用户数新增数', num: 2, unit: '人', isVis: true, isDecimal: false, color: '#2db628' },
    ]);
    // 模拟：时间 + 金额数据
    const [xData, setXData] = useState<string[]>([]);
    const [yData1, setYData1] = useState<number[]>([]);
    const [yData2, setYData2] = useState<number[]>([]);

    // 模拟实时更新（跟随后台数据）
    useEffect(() => {

        if (tabAct === 1) {
            const initX = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'];
            const initY1 = [1800, 6000, 18440, 26000, 35024, 38000];
            const initY2 = [150, 330, 480, 600, 680, 780];
            setXData(initX);
            setYData1(initY1);
            setYData2(initY2);
        } else if (tabAct === 2) {
            const initX = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
            const initY1 = [50056, 60400, 78000, 95365, 158511, 235831, 389291];
            const initY2 = [1506, 3330, 4802, 6030, 6801, 7830];
            setXData(initX);
            setYData1(initY1);
            setYData2(initY2);

        } else if (tabAct === 3) {
            const initX = ['04-01', '04-05', '04-10', '04-15', '04-20', '04-25', '04-30'];
            const initY1 = [40056, 50400, 68000, 75365, 88511, 95831, 109291];
            const initY2 = [1506, 3330, 4802, 6030, 6801, 7830];
            setXData(initX);
            setYData1(initY1);
            setYData2(initY2);
        } else if (tabAct === 4 && time) {
            const startTime = time[0];
            const endTime = time[1];
            const initX = getDateRangeArray(startTime, endTime);

            const initY1 = generateMockData(initX).sales;
            const initY2 = generateMockData(initX).orders;
            setXData(initX);
            setYData1(initY1);
            setYData2(initY2);
        }

    }, [tabAct, time]);

    /**
 * 根据日期数组长度，自动生成模拟数据
 * @param dateList 日期数组（长度多少，生成多少数据）
 * @returns { sales: number[], orders: number[] }
 */
    const generateMockData = (dateList: string[]) => {
        const length = dateList.length;
        const sales: number[] = []; // 销售额
        const orders: number[] = []; // 订单数

        for (let i = 0; i < length; i++) {
            // 订单数：80 ~ 200 随机
            const order = Math.floor(Math.random() * 120) + 80;
            // 销售额：订单 * 25~45 元（模拟客单价）
            const sale = order * (Math.floor(Math.random() * 20) + 25);

            orders.push(order);
            sales.push(sale);
        }

        return { sales, orders };
    };

    /**
 * 把开始和结束日期，展开成包含中间所有日期的字符串数组
 * @param startTime 开始日期 'YYYY-MM-DD'
 * @param endTime 结束日期 'YYYY-MM-DD'
 * @returns 平铺的日期数组 ['2025-01-01', '2025-01-02', ...]
 */
    const getDateRangeArray = (startTime: string, endTime: string): string[] => {
        const result: string[] = [];
        const start = new Date(startTime);
        const end = new Date(endTime);

        // 校验日期是否有效
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            console.error('日期格式无效，请使用 YYYY-MM-DD');
            return [];
        }

        // 从开始日期循环到结束日期，每次加1天
        let current = new Date(start);
        while (current <= end) {
            // 格式化为 YYYY-MM-DD
            const year = current.getFullYear();
            const month = String(current.getMonth() + 1).padStart(2, '0');
            const day = String(current.getDate()).padStart(2, '0');
            result.push(`${year}-${month}-${day}`);

            // 日期 +1 天
            current.setDate(current.getDate() + 1);
        }

        return result;
    };


    return (
        <div className='card-outlat'>
            <div className='card-box'>
                {
                    card.map((item) => {
                        return <div className='card-item' key={item.key}>
                            <div className='card-item-title'>{item.title}</div>
                            <div className='card-item-num'>
                                <DigitalRoll value={item.num} isDecimal={item.isDecimal} color={item.color} />
                                <span className='card-item-unit'>{item.unit}</span>
                            </div>
                        </div>
                    })
                }

            </div>
            <LineChart xData={xData} yData1={yData1} yData2={yData2} />
        </div>

    )
}
