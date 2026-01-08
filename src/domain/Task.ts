export class Task {
  private _id?: string;
  private _title: string;
  private _completed: boolean;

  constructor(title: string, completed = false, id?: string) {
    this._title = title;
    this._completed = completed;
    this._id = id;
  }

  get id(): string | undefined {
    return this._id;
  }

  get title(): string {
    return this._title;
  }

  get completed(): boolean {
    return this._completed;
  }

  complete(): void {
    this._completed = true;
  }

  updateTitle(title: string): void {
    this._title = title;
  }
}
