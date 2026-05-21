import { Order } from './App'

type OrderCardProps = {
  order: Order
  onStatusChange: (id: number) => void
  onDelete: (id: number) => void
}

export function OrderCard({ order, onStatusChange, onDelete }: OrderCardProps) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      margin: '10px 0',
      borderRadius: '5px',
      backgroundColor: order.status ? '#e6ffe6' : '#fff5e6'
    }}>
      <h3>Заказ №{order.id}</h3>
      <p><strong>Клиент:</strong> {order.customerName}</p>
      <p><strong>Кофе:</strong> {order.coffeeType}</p>
      <p><strong>Статус:</strong> {order.status ? 'Готов' : 'Ожидает'}</p>
      
      <button onClick={() => onStatusChange(order.id)}>
        {order.status ? 'Вернуть в ожидание' : 'Готов'}
      </button>
      <button onClick={() => onDelete(order.id)} style={{ marginLeft: '10px', color: 'red' }}>
        Удалить
      </button>
    </div>
  )
}
