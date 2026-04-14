export class FilterRoadClosuresByZone {
  constructor(private repository: any) {}

  async execute(zone: string) {
    const closures = await this.repository.getAll();

    if (!zone || zone.trim() === '') {
      return closures;
    }

    const search = zone.toLowerCase();

    return closures.filter((closure: any) => {
      const title = closure.title?.toLowerCase() || '';
      const description = closure.description?.toLowerCase() || '';

      return (
        title.includes(search) ||
        description.includes(search)
      );
    });
  }
}