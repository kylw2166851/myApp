import axios from "axios"
import type { TableParamsTpye } from '@/interface/skill'
// 登出
export const getSkillTableDataApi = (params: TableParamsTpye) => {
    return axios.post('/api/getSkillTableData', { params })
}
