import { useState, useEffect } from 'react'
import { OrderCard } from './OrderCard'

export type Order = {
  id: number
  customerName: string
  coffeeType: string
  status: boolean
}

type Filter = 'all' | 'pending' | 'ready'

export default function App() {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  const [customerName, setCustomerName] = useState('')
  const [coffeeType, setCoffeeType] = useState('Эспрессо')
  const [filter, setFilter] = useState<Filter>('all')

  const handleAddOrder = () => {
    if (customerName.trim() === '') return
    const newOrder: Order = {
      id: Date.now(),
      customerName: customerName.trim(),
      coffeeType,
      status: false,
    }
    setOrders([...orders, newOrder])
    setCustomerName('')
    setCoffeeType('Эспрессо')
  }

  const handleDelete = (idToDelete: number) => {
    setOrders(orders.filter(order => order.id !== idToDelete))
  }

  const handleStatusChange = (idToChange: number) => {
    setOrders(
      orders.map(order =>
        order.id === idToChange
          ? { ...order, status: !order.status }
          : order
      )
    )
  }
  const filteredOrders = orders.filter(order => {
    if (filter === 'pending') return !order.status
    if (filter === 'ready') return order.status
    return true
  })

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Управление заказами кофейни</h2>
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Имя клиента"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <select value={coffeeType} onChange={(e) => setCoffeeType(e.target.value)} style={{ marginLeft: '10px' }}>
          <option value="Эспрессо">Эспрессо</option>
          <option value="Капучино">Капучино</option>
          <option value="Латте">Латте</option>
        </select>
        <button onClick={handleAddOrder} style={{ marginLeft: '10px' }}>Добавить заказ</button>
      </div>
      <hr />
      <div style={{ margin: '20px 0' }}>
        <strong style={{ marginRight: '10px' }}>Фильтр:</strong>
        <button 
          onClick={() => setFilter('all')} 
          style={{ fontWeight: filter === 'all' ? 'bold' : 'normal', marginRight: '5px' }}
        >
          Все ({orders.length})
        </button>
        <button 
          onClick={() => setFilter('pending')} 
          style={{ fontWeight: filter === 'pending' ? 'bold' : 'normal', marginRight: '5px' }}
        >
          Ожидают ({orders.filter(o => !o.status).length})
        </button>
        <button 
          onClick={() => setFilter('ready')} 
          style={{ fontWeight: filter === 'ready' ? 'bold' : 'normal' }}
        >
          Готовы ({orders.filter(o => o.status).length})
        </button>
      </div>
      <div>
        {filteredOrders.length === 0 ? (
          <p>Нет заказов в этой категории</p>
        ) : (
          filteredOrders.map(order => (
            <OrderCard
              key={order.id}
              order={order}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  )
}