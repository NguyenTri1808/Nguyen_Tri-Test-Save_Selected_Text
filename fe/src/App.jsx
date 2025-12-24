import { useEffect, useState } from "react";
import { List, Typography, Spin } from "antd";
import { savedTextService } from "./services/savedTextService";

const { Text, Link } = Typography;

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await savedTextService.list();
      setItems(Array.isArray(data) ? data : data.data || []);
    } finally {
      setLoading(false);
    }
  };
  // mỗi lần mở popup chạy lại
  useEffect(() => {
    load(); 
  }, []);

  return (
    <div style={{ width: 360, padding: 12 }}>
      <Text strong>Saved Texts</Text>
      {loading ? (
        <div style={{ padding: 16, textAlign: "center" }}>
          <Spin />
        </div>
      ) : (
        <List
          style={{ marginTop: 8 }}
          dataSource={items}
          renderItem={(it) => (
            <List.Item>
              <div>
                <div style={{ fontWeight: 600 }}>{it.text}</div>
                <Link href={it.url} target="_blank">
                  Open page
                </Link>
              </div>
            </List.Item>
          )}
        />
      )}
    </div>
  );
}
