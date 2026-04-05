import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useSocket } from '../hooks/useSocket';
import api from '../lib/api';
import { format } from 'date-fns';

export default function TrackOrder() {
  const { orderId } = useParams<{ orderId: string }>();
  const socket = useSocket();

  const { data: shipment, refetch } = useQuery({
    queryKey: ['shipment', orderId],
    queryFn: () => api.get(`/shipments/order/${orderId}`).then((r) => r.data),
  });

  useEffect(() => {
    if (!socket || !orderId) return;
    socket.emit('order:track', { orderId: Number(orderId) });
    socket.on('order:status:update', () => refetch());
    return () => {
      socket.emit('order:untrack', { orderId: Number(orderId) });
      socket.off('order:status:update');
    };
  }, [socket, orderId, refetch]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Track Order #{orderId}</h1>
      {shipment ? (
        <div>
          <div className="bg-surface rounded-xl p-5 mb-6">
            <p><span className="font-medium">Status:</span> {shipment.status}</p>
            {shipment.awbCode && <p><span className="font-medium">AWB:</span> {shipment.awbCode}</p>}
            {shipment.courierName && <p><span className="font-medium">Courier:</span> {shipment.courierName}</p>}
            {shipment.trackingUrl && (
              <a href={shipment.trackingUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline text-sm">
                Track on courier website →
              </a>
            )}
          </div>

          {shipment.events?.length > 0 && (
            <div>
              <h2 className="font-semibold mb-3">Tracking History</h2>
              <div className="space-y-3">
                {shipment.events.map((event: { id: number; status: string; location?: string; description?: string; eventTime: string }) => (
                  <div key={event.id} className="flex gap-4 bg-surface p-3 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">{event.status}</p>
                      {event.location && <p className="text-xs opacity-60">{event.location}</p>}
                      <p className="text-xs opacity-50">{format(new Date(event.eventTime), 'dd MMM yyyy HH:mm')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 opacity-60">Shipment information not available yet</div>
      )}
    </div>
  );
}
