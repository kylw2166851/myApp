import React, { useEffect, useState } from 'react'
import './about.less';
import { DatePicker } from 'antd';
import HomeCard from '../component/homeCard';
import moment from 'moment';

const tabs = [
  { name: '当日', key: 1 },
  { name: '近一周', key: 2 },
  { name: '近一月', key: 3 },
  { name: '自定义日期', key: 4 },
]
export default function about() {
  const [tabAct, setTabAct] = useState(1);
  const [time, setTime] = useState<string[]>([]);

  const changeTab = (key: number) => {
    setTabAct(key);
  }

  const changeTime = (e: any, dateStrings: [string, string]) => {
    setTime(dateStrings)
  }

  return (
    <div className='about-container'>
      <div className='about-tabs'>
        {
          tabs.map((item) => {
            return <div
              key={item.key}
              className={tabAct === item.key ? 'about-tabs-item about-tabs-item-active' : 'about-tabs-item'}
              onClick={() => changeTab(item.key)}
            >{item.name}</div>
          })
        }
        {
          tabAct === 4 ?
            <DatePicker.RangePicker onChange={changeTime} />
            : null
        }
      </div>
      <HomeCard tabAct={tabAct} time={time} />
    </div>
  )
}
