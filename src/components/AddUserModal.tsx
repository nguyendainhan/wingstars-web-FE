import { useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';

export interface UserFormData {
  username: string;
  phone: string;
  displayName: string;
  email: string;
  role: string;
}

interface AddUserModalProps {
  onClose: () => void;
  onSave: (data: UserFormData) => void;
  initialData?: UserFormData | null;
}

export default function AddUserModal({ onClose, onSave, initialData }: AddUserModalProps) {
  // Khởi tạo instance của Form để có thể điều khiển (reset, set dữ liệu)
  const [form] = Form.useForm();

  // Mỗi khi mở Modal, nếu có dữ liệu cũ thì đổ vào Form, không thì xóa trắng
  useEffect(() => {
    if (initialData) {
      form.setFieldsValue(initialData);
    } else {
      form.resetFields();
    }
  }, [initialData, form]);

  const handleOk = () => {
    // validateFields() sẽ kiểm tra toàn bộ Rules bên dưới
    // Nếu OK nó trả về data, nếu LỖI nó sẽ tự hiện chữ đỏ và dừng lại
    form.validateFields()
      .then((values) => {
        onSave(values);
        onClose();
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  return (
    <Modal
      title={<span className="text-lg font-bold text-gray-800">{initialData ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}</span>}
      open={true} // Vì mình đã dùng && ở ngoài UsersPage nên cứ để true
      onOk={handleOk}
      onCancel={onClose}
      okText="Lưu thay đổi"
      cancelText="Hủy"
      okButtonProps={{ className: 'bg-[#FF9FB8] hover:!bg-[#FF6B93] border-none h-10 rounded-lg' }}
      cancelButtonProps={{ className: 'h-10 rounded-lg' }}
      width={500}
      centered
    >
      <Form
        form={form}
        layout="vertical" // Nhãn nằm trên ô Input giống Android
        name="user_form"
        initialValues={{ role: '客戶' }}
        className="mt-6"
      >
        <Form.Item
          name="username"
          label="使用者名稱"
          rules={[{ required: true, message: 'Vui lòng nhập tên đăng nhập!' }]}
        >
          <Input placeholder="Nhập tên đăng nhập..." className="rounded-lg py-2" />
        </Form.Item>

        <Form.Item
          name="displayName"
          label="顯示名稱"
          rules={[{ required: true, message: 'Vui lòng nhập tên hiển thị!' }]}
        >
          <Input placeholder="Nhập tên hiển thị..." className="rounded-lg py-2" />
        </Form.Item>

        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="phone"
            label="手機"
            rules={[
              { required: true, message: 'Vui lòng nhập số điện thoại!' },
              { pattern: /^[0-9]{10}$/, message: 'Số điện thoại phải có đúng 10 chữ số!' }
            ]}
          >
            <Input placeholder="09xxxxxxxx" className="rounded-lg py-2" />
          </Form.Item>

          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true }]}
          >
            <Select className="h-10">
              <Select.Option value="客戶">客戶</Select.Option>
              <Select.Option value="管理員">管理員</Select.Option>
              <Select.Option value="網站管理員">網站管理員</Select.Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item
          name="email"
          label="電子郵件地址"
          rules={[
            { required: true, message: 'Vui lòng nhập email!' },
            { type: 'email', message: 'Định dạng email không hợp lệ!' }
          ]}
        >
          <Input placeholder="example@gmail.com" className="rounded-lg py-2" />
        </Form.Item>
      </Form>
    </Modal>
  );
}