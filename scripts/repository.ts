// Yaddaşdakı siyahı üzərində axtarış — id-si olan istənilən tip üçün.
export class Repository<T extends { id: number }> {
  readonly items: T[];

  constructor(items: T[]) {
    this.items = items;
  }

  findById(id: number): T | null {
    return this.items.find((item) => item.id === id) ?? null;
  }
}
