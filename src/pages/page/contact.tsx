
import { useState } from 'react';
import {
  Avatar,
  Card,
  Typography,
  Form,
  Input,
  Button,
  Upload,
  message,
  Space,
  Divider
} from 'antd';
import {
  UploadOutlined,
  UserOutlined,
  LockOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router';
import usePermission from '../../store/useAuthStore'; // 你的权限状态
import _ from 'lodash';

const { Title, Text } = Typography;

const permissionsKeyValue = [
  { value: '首页', key: '/' },
  { value: '用户管理', key: '/user' },
  { value: '个人中心', key: '/profile' },
]

const Profile = () => {
  const navigate = useNavigate();
  const { permissions, logout } = usePermission(); // 当前用户权限
  const [avatar, setAvatar] = useState(''); // 头像
  const [form] = Form.useForm();

  // 模拟当前用户信息
  const userInfo = {
    username: 'admin',
    roleName: '超级管理员',
  };

  // 头像上传（前端预览）
  const handleChangeAvatar = (info: any) => {
    // 直接取当前文件
    const file = info.file;
    // debugger
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatar(url);
      message.success('头像上传成功！');
    }
  };

  // 修改密码提交
  const handleUpdatePwd = async () => {
    try {
      const values = await form.validateFields();
      console.log('修改密码：', values);
      message.success('密码修改成功！请重新登录');
      form.resetFields();
      handleLogout();
    } catch (err) {
      message.error('校验失败');
    }
  };

  // 退出登录
  const handleLogout = () => {
    localStorage.clear();
    logout();
    navigate('/login');
    message.success('已退出登录');
  };

  const backValue = (key: string) => {
    return _.find(permissionsKeyValue, (o) => o.key === key)?.value || null
  }

  return (
    <div style={{ width: '60%', margin: '0 auto', padding: '0 20px' }}>
      <Card>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          {/* 头像 */}
          <Upload
            name="avatar"
            showUploadList={false}
            beforeUpload={() => false}
            onChange={handleChangeAvatar}
          >
            {avatar ? (
              <Avatar src={avatar} size={100} />
            ) : (
              <Avatar size={100} icon={<UserOutlined />} />
            )}
            <div style={{ marginTop: 10 }}>
              <Button icon={<UploadOutlined />} type="text">
                更换头像
              </Button>
            </div>
          </Upload>

          {/* 用户名 + 角色 */}
          <Title level={5} style={{ marginTop: 10 }}>
            用户名：{userInfo.username}
          </Title>
          <Text type="secondary">角色：{userInfo.roleName}</Text>
        </div>

        <Divider />

        {/* 权限说明 */}
        <div style={{ marginBottom: 20 }}>
          <Title level={5}>当前权限</Title>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {permissions.map((item) => (
              <Button key={item} size="small" type="primary" ghost>
                {backValue(item)}
              </Button>
            ))}
          </div>
        </div>

        <Divider />

        {/* 修改密码 */}
        <div>
          <Title level={5}>修改密码</Title>
          <Form
            form={form}
            layout="vertical"
            style={{ marginTop: 10 }}
          >
            <Form.Item
              name="oldPwd"
              label="旧密码"
              rules={[{ required: true, message: '请输入旧密码' }]}
            >
              <Input.Password placeholder="请输入旧密码" />
            </Form.Item>

            <Form.Item
              name="newPwd"
              label="新密码"
              rules={[{ required: true, message: '请输入新密码' }]}
            >
              <Input.Password placeholder="请输入新密码" />
            </Form.Item>

            <Form.Item
              name="confirmPwd"
              label="确认密码"
              dependencies={['newPwd']}
              rules={[
                { required: true, message: '请确认密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPwd') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次密码不一致'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="请确认新密码" />
            </Form.Item>

            <Form.Item>
              <Space>
                <Button
                  type="primary"
                  onClick={handleUpdatePwd}
                  icon={<LockOutlined />}
                >
                  确认修改密码
                </Button>
                <Button onClick={() => form.resetFields()}>重置</Button>
              </Space>
            </Form.Item>
          </Form>
        </div>

        <Divider />

        {/* 退出登录 */}
        <Button
          danger
          block
          icon={<LogoutOutlined />}
          onClick={handleLogout}
        >
          清除缓存并退出登录
        </Button>
      </Card>
    </div>
  )
}

export default Profile