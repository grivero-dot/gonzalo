
export interface InvoiceRow {
  id: string;
  invoiceNumber: string;
  clientName: string;
  date: string;
  amount: number;
  status: 'Pending' | 'Processed' | 'Failed';
  reportType: string;
}

export interface AttachedFile {
  name: string;
  size: string;
  type: string;
}

export enum ConnectionStatus {
  ONLINE = 'online',
  OFFLINE = 'offline',
  CONNECTING = 'connecting'
}
