import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface LineChartProps {
    // X轴数据：['1月','2月','3月']
    xData: string[];
    // 折线数据1：[120, 200, 150]
    yData1: number[];
    // 折线数据2：[120, 200, 150]
    yData2: number[];
    // 图表标题
    title?: string;
    // 单位
    unit?: string;
}

const LineChart: React.FC<LineChartProps> = ({
    xData,
    yData1,
    yData2,
    title = '订单趋势',
    unit = '元'
}) => {
    const chartRef = useRef<HTMLDivElement>(null);
    const chartInstance = useRef<echarts.ECharts | null>(null);

    // 初始化图表
    useEffect(() => {
        // console.log(xData)
        // console.log(yData1)
        // console.log(yData2)
        // debugger
        if (!chartRef.current) return;

        // 初始化
        chartInstance.current = echarts.init(chartRef.current);

        // 配置项
        const option: echarts.EChartsOption = {
            // 图表标题
            title: {
                text: '月度销售额与订单数统计',
                left: 'center',
                textStyle: { fontSize: 18 }
            },
            // 提示框（鼠标悬浮显示数据）
            tooltip: {
                trigger: 'axis', // 坐标轴触发
                axisPointer: { type: 'cross' } // 十字准星
            },
            // 图例
            legend: {
                data: ['销售额', '订单数'],
                bottom: 10,
                textStyle: { fontSize: 14 }
            },
            // X轴（时间/月份）
            xAxis: {
                type: 'category',
                data: xData,
                // ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                axisLabel: { fontSize: 12 }
            },
            // 双Y轴配置
            yAxis: [
                {
                    // 左侧Y轴：销售额
                    type: 'value',
                    name: '销售额（元）',
                    position: 'left',
                    nameTextStyle: { color: '#2f86eb' },
                    axisLine: { lineStyle: { color: '#2f86eb' } }
                },
                {
                    // 右侧Y轴：订单数
                    type: 'value',
                    name: '订单数（单）',
                    position: 'right',
                    nameTextStyle: { color: '#ff7d00' },
                    axisLine: { lineStyle: { color: '#ff7d00' } }
                }
            ],
            // 数据系列
            series: [
                {
                    name: '销售额',
                    type: 'line', // 折线图
                    yAxisIndex: 0, // 绑定左侧Y轴
                    data: yData1,
                    // [2500, 3200, 2800, 4500, 3900, 5200, 6100, 5800, 7200, 6800, 8500, 9200],\
                    itemStyle: { color: '#2f86eb' }, // 线条颜色
                    smooth: true, // 平滑曲线
                    lineStyle: { width: 3 }
                },
                {
                    name: '订单数',
                    type: 'line',
                    yAxisIndex: 1, // 绑定右侧Y轴
                    data: yData2,
                    // [120, 150, 135, 200, 180, 240, 280, 260, 320, 300, 380, 420],
                    itemStyle: { color: '#ff7d00' },
                    smooth: true,
                    lineStyle: { width: 3 }
                }
            ]
        };

        chartInstance.current.setOption(option);

        // 自适应窗口
        const resize = () => chartInstance.current?.resize();
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            chartInstance.current?.dispose();
        };
    }, [xData, yData1, yData2, title, unit]);

    return (
        <div
            ref={chartRef}
            style={{
                width: '85%',
                height: 'calc(100% - 230px)',
                background: '#fff',
                margin: '40px auto',
                padding: '20px 0px'
            }}
        />
    );
};

export default LineChart;