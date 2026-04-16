import { useState, useEffect } from 'react';
import './homeCard.less';

// 数字格式化：每三位加逗号
const formatNum = (num: number) => {
    return num.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
};

const DigitalRoll = ({ value = 0, isDecimal = false, color = '#2db628' }) => {
    const [display, setDisplay] = useState(formatNum(value));

    useEffect(() => {
        setDisplay(isDecimal ? formatNum(value) : value.toString());
    }, [value]);

    return (
        <span className="digital-roll" style={{ color: color }}>
            <span className="digital-roll-item">
                {isDecimal ? `¥` + display : display}
            </span>
        </span>
    );
};

export default DigitalRoll;