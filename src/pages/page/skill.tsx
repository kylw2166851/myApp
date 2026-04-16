import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Button, message, Table, Input, Modal, Form, Popconfirm } from 'antd';
import type { FormProps, } from 'antd';
import './skill.less';
import { getSkillTableDataApi } from '@/api/skill';
import type { TableParamsTpye } from '@/interface/skill';
import { debounce } from 'lodash';
import AuthButton from '../component/authButton';



type FieldType = {
  name: string;
  age: string;
  address: string;
};

interface TableItem {
  key: number;
  name: string;
  age: string;
  address: string;
}

interface TableDataState {
  data: TableItem[];
  total: number;
}

export default function skill() {
  const [form] = Form.useForm<TableItem>();
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: '住址',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: '操作',
      dataIndex: 'op',
      key: 'op',
      render: (_: any, record: TableItem) => {
        return <div className='tableRowBtn'>
          <AuthButton perm='user:edit'>
            <span onClick={() => editData(record)}>编辑</span>
          </AuthButton>


          <AuthButton perm='user:delete'>
            &ensp;|&ensp;
            <Popconfirm
              okText="确定"
              cancelText="取消"
              title="确定要删除吗？" onConfirm={() => deleteRow(record)}>
              <span>删除</span>
            </Popconfirm>
          </AuthButton>


        </div>
      }
    }
  ];
  const [tableParams, setTableParams] = useState<TableParamsTpye>({
    pageIndex: 1,
    pageSize: 15,
    keyWords: '',
  })
  const [tableData, setTableData] = useState<TableDataState>({ data: [], total: 0 });
  // 新增：存原始数据（搜索必须用）
  const [originData, setOriginData] = useState<TableItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRow, setCurrentRow] = useState<TableItem | null>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const debouncedSearch = useCallback(
    debounce((keyWords: string) => {
      if (!keyWords.trim()) {
        setTableData((prev) => ({ total: originData.length, data: originData }));
        return;
      }
      const filtered = originData.filter((item) =>
        item.name.includes(keyWords) ||
        item.address.includes(keyWords) ||
        item.age.toString().includes(keyWords)
      );
      setTableData((prev) => ({ total: filtered.length, data: filtered }));
    }, 500),
    [originData]
  )
  const getData = async () => {
    const res: any = await getSkillTableDataApi(tableParams);
    if (res.data?.success) {
      const { data, total } = res.data.data;
      setTableData({ data, total })
      setOriginData(data);       // 存原始数据
    } else {
      message.warning(res.msg)
    }
  }
  const onChange = (pageIndex: number) => {
    setTableParams({
      ...tableParams,
      pageIndex
    })
  }
  const onShowSizeChange = (pageSize: number) => {
    setTableParams({
      ...tableParams,
      pageSize
    })
  }



  const inputSearch = (e: any) => {
    const keyWords = e.target.value;
    setTableParams({
      ...tableParams,
      keyWords
    })

    debouncedSearch(keyWords.trim());
  }

  const addData = async () => {
    setCurrentRow(null);      // 标记为新增
    await setIsModalOpen(true)
    form.resetFields();      // 清空表单
  }

  const editData = (record?: TableItem) => {
    setIsModalOpen(true)
    if (record) {
      form.setFieldsValue(record);
      setCurrentRow(record);      // 标记为新增
    }
  }

  const deleteRow = (record: TableItem) => {
    setTableData(prev => ({
      ...prev,
      // 直接用 filter 过滤掉要删除的项，返回新数组
      data: prev.data.filter(item => item.key !== record.key),
      total: prev.total - 1
    }));
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    // console.log('Success:', values);
    // console.log(tableData)
    // 1. 验证表单
    const validateValues = await form.validateFields();

    if (currentRow) {
      //编辑
      setTableData((prev) => ({
        ...prev,
        data: prev.data.map((item) =>
          item.key === currentRow.key ? { ...item, ...validateValues } : item
        ),
      }));
    } else {
      //新增
      const newItem: TableItem = {
        key: Date.now(),
        name: values.name,
        age: values.age,
        address: values.address,
      };

      // React 不可变更新，不修改原数组
      setTableData(prev => ({
        ...prev,
        data: [newItem, ...prev.data,],
        total: prev.total + 1,
      }));
    }
    message.success(currentRow ? '编辑成功' : '新增成功');
    setIsModalOpen(false);
  };

  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  const modelMemo = useMemo(() => {
    return <Modal
      title="增加"
      closable={{ 'aria-label': 'Custom Close Button' }}
      open={isModalOpen}
      footer={null}
      mask={{ closable: false }} // 👈 核心修复：废弃属性替换
      destroyOnHidden={true}
      onCancel={handleCancel}
    >
      <Form
        form={form}
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="名字"
          name="name"
          rules={[{ required: true, message: '请输入名字' }]}
        >
          <Input style={{ width: 256 }} />
        </Form.Item>

        <Form.Item<FieldType>
          label="年龄"
          name="age"
          rules={[{ required: true, message: '请输入年龄' }]}
        >
          <Input style={{ width: 256 }} />
        </Form.Item>

        <Form.Item<FieldType>
          label="住址"
          name="address"
          rules={[{ required: true, message: '请输入住址' }]}
        >
          <Input style={{ width: 256 }} />
        </Form.Item>
        <br />
        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            确定
          </Button>
          <Button style={{ marginLeft: 20 }} onClick={() => { setIsModalOpen(false) }}>
            取消
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  }, [isModalOpen])

  useEffect(() => {
    getData();

  }, [])
  return (
    <div className='skill-table-cont'>
      <div className='skill-table-btn'>
        <AuthButton perm='user:add'>
          <Button type='primary' onClick={addData}>增加</Button>
        </AuthButton>
        <AuthButton perm='user:batchDelete'>
          <Button
            type='dashed'
            danger
            disabled={selectedRowKeys.length === 0}
            onClick={() => {
              if (selectedRowKeys.length === 0) {
                message.warning('请选择数据');
                return;
              }
              Modal.confirm({
                title: '批量删除',
                content: `确定删除 ${selectedRowKeys.length} 条数据？`,
                okText: '确定',
                cancelText: '取消',
                onOk: () => {
                  const newData = originData.filter(item => !selectedRowKeys.includes(item.key))
                  setOriginData(newData);
                  if (tableParams.keyWords) {
                    const tempData = tableData.data.filter(item => !selectedRowKeys.includes(item.key))
                    setTableData({ data: tempData, total: tempData.length });
                  } else {
                    setTableData({ data: newData, total: newData.length });
                  }
                  setSelectedRowKeys([]);
                  message.success('批量删除成功');
                }
              })
            }}
          >批量删除</Button>
        </AuthButton>

        <Input style={{ width: 256 }} placeholder='输入姓名查询' onChange={inputSearch} />
      </div>
      {modelMemo}

      <div className='skill-table'>
        <Table
          // virtual
          className='skill-table-main'
          columns={columns}
          dataSource={tableData.data}
          rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }}
          scroll={tableData.total < 11 ? {} : {
            y: 'calc(100% - 55px)', // 动态高度（关键！）
            // y: '100%', // 动态高度（关键！）
            x: 'max-content' // 横向自适应，解决列过多溢出
          }}
          pagination={{
            pageSize: 15,
            current: tableParams.pageIndex,
            total: tableData.total,
            showSizeChanger: false,
            showQuickJumper: true,
            locale: {
              jump_to: '跳至',   // 关键！不是 goTo
              page: '页',
              prev_page: '上一页',
              next_page: '下一页',
              items_per_page: '条/页',
            },
            onChange,
            onShowSizeChange,
            showTotal: (total) => `共 ${total}条数据`,
            hideOnSinglePage: true
          }}
        />
      </div>
    </div>
  )
}
