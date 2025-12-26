'use client';

import * as React from 'react';
import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Edit, Save, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export type Order = {
  id: string;
  etsyOrderId: string;
  customerName: string;
  orderDate: Date;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Canceled';
  orderPrice: number;
  orderCost: number;
  shippingCost: number;
  additionalFees: number;
  notes?: string;
  trackingNumber?: string;
};

const statusVariantMap: { [key in Order['status']]: 'default' | 'secondary' | 'destructive' } = {
    Pending: 'secondary',
    Shipped: 'default',
    Delivered: 'default',
    Canceled: 'destructive',
};

const getStatusBadgeVariant = (status: Order['status']) => {
    if (status === 'Shipped' || status === 'Delivered') return 'default';
    if (status === 'Canceled') return 'destructive';
    return 'secondary';
}

type OrdersTableProps = {
  data: Order[];
  onUpdateOrder: (order: Order) => void;
};

function OrderEditForm({ order, onSave, onCancel }: { order: Order; onSave: (updatedOrder: Order) => void; onCancel: () => void }) {
    const [editedOrder, setEditedOrder] = useState(order);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditedOrder({ ...editedOrder, [name]: name.endsWith('Cost') || name.endsWith('Fees') ? parseFloat(value) || 0 : value });
    };

    const handleStatusChange = (value: Order['status']) => {
        setEditedOrder({ ...editedOrder, status: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(editedOrder);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-accent/50 rounded-lg">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="status">Status</Label>
                     <Select onValueChange={handleStatusChange} defaultValue={editedOrder.status}>
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Shipped">Shipped</SelectItem>
                            <SelectItem value="Delivered">Delivered</SelectItem>
                            <SelectItem value="Canceled">Canceled</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div>
                    <Label htmlFor="trackingNumber">Tracking Number</Label>
                    <Input id="trackingNumber" name="trackingNumber" value={editedOrder.trackingNumber} onChange={handleInputChange} />
                </div>
            </div>
             <div className="grid grid-cols-3 gap-4">
                <div>
                    <Label htmlFor="orderCost">Order Cost (USD)</Label>
                    <Input type="number" id="orderCost" name="orderCost" value={editedOrder.orderCost} onChange={handleInputChange} />
                </div>
                <div>
                    <Label htmlFor="shippingCost">Shipping Cost (USD)</Label>
                    <Input type="number" id="shippingCost" name="shippingCost" value={editedOrder.shippingCost} onChange={handleInputChange} />
                </div>
                <div>
                    <Label htmlFor="additionalFees">Additional Fees (USD)</Label>
                    <Input type="number" id="additionalFees" name="additionalFees" value={editedOrder.additionalFees} onChange={handleInputChange} />
                </div>
            </div>

            <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" value={editedOrder.notes} onChange={handleInputChange} />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="ghost" size="icon" onClick={onCancel}><X className="size-4"/></Button>
                <Button type="submit" variant="ghost" size="icon"><Save className="size-4" /></Button>
            </div>
        </form>
    );
}

export function OrdersTable({ data, onUpdateOrder }: OrdersTableProps) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);

  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(parseInt(value, 10));
    setPage(0);
  };

  const handlePreviousPage = () => {
    setPage((prev) => Math.max(0, prev - 1));
  };

  const handleNextPage = () => {
    setPage((prev) => Math.min(prev + 1, pageCount - 1));
  };
  
  const handleSave = (updatedOrder: Order) => {
      onUpdateOrder(updatedOrder);
      setEditingOrderId(null);
  }

  const pageCount = Math.ceil(data.length / rowsPerPage);
  const paginatedData = data.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <Card className="shadow-md rounded-2xl">
      <div className="p-4">
        {paginatedData.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {paginatedData.map((order) => (
              <AccordionItem value={order.id} key={order.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex justify-between items-center w-full pr-4">
                    <div className="text-left">
                        <p className="font-bold text-foreground">#{order.etsyOrderId}</p>
                        <p className="text-sm text-muted-foreground">{order.customerName}</p>
                    </div>
                    <div className="text-right">
                         <p className="font-semibold text-foreground">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.orderPrice)}
                        </p>
                        <p className="text-sm text-muted-foreground">{format(order.orderDate, 'MM/dd/yy')}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  {editingOrderId === order.id ? (
                      <OrderEditForm order={order} onSave={handleSave} onCancel={() => setEditingOrderId(null)} />
                  ) : (
                    <div className="p-4 space-y-4">
                        <div className="flex justify-between items-start">
                             <div>
                                <h4 className="font-semibold">Order Details</h4>
                                <p className="text-sm text-muted-foreground">Tracking: {order.trackingNumber || 'N/A'}</p>
                                <p className="text-sm text-muted-foreground">Notes: {order.notes || 'None'}</p>
                             </div>
                             <Badge variant={getStatusBadgeVariant(order.status)}>{order.status}</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="text-center p-2 bg-accent/50 rounded-md">
                                <p className="text-muted-foreground">Order Cost</p>
                                <p className="font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.orderCost)}</p>
                            </div>
                            <div className="text-center p-2 bg-accent/50 rounded-md">
                                <p className="text-muted-foreground">Shipping</p>
                                <p className="font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.shippingCost)}</p>
                            </div>
                            <div className="text-center p-2 bg-accent/50 rounded-md">
                                <p className="text-muted-foreground">Fees</p>
                                <p className="font-semibold">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.additionalFees)}</p>
                            </div>
                        </div>
                         <div className="flex justify-end">
                            <Button variant="ghost" size="sm" onClick={() => setEditingOrderId(order.id)}>
                                <Edit className="mr-2 size-4" /> Edit
                            </Button>
                        </div>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="text-center p-8 text-muted-foreground">
            No orders found.
          </div>
        )}
      </div>
      {data.length > 0 && (
        <div className="flex items-center justify-between p-4 border-t">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Rows per page:</span>
            <Select
              value={String(rowsPerPage)}
              onValueChange={handleRowsPerPageChange}
            >
              <SelectTrigger className="w-[70px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 25, 50, 100].map((value) => (
                  <SelectItem key={value} value={String(value)}>
                    {value}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Page {page + 1} of {pageCount}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePreviousPage}
                disabled={page === 0}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNextPage}
                disabled={page >= pageCount - 1}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
