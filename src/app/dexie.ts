import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Produk } from './produk';

@Injectable({
  providedIn: 'root'
})
export class DexieService extends Dexie {
  produkTable!: Table<Produk, number>;

  constructor() {
    super('SimobileDatabase');
    
    this.version(1).stores({
      produkTable: 'id, nama, hargaJual, stok'
    });
    
    this.produkTable = this.table('produkTable');
  }

  async simpanDaftarProduk(daftar: Produk[]): Promise<void> {
    await this.transaction('rw', this.produkTable, async () => {
      await this.produkTable.clear();
      await this.produkTable.bulkPut(daftar);
    });
  }

  async hapusProduk(id: number): Promise<void> {
    await this.produkTable.delete(id);
  }

  async ambilDaftarProduk(): Promise<Produk[]> {
    return await this.produkTable.toArray();
  }

  async ambilProdukById(id: number): Promise<Produk | undefined> {
    return await this.produkTable.get(id);
  }
}