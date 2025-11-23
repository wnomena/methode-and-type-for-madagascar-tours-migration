type Itinerary = {
    id:number,place:string,order_id:number,circuit_id:number
}
type Equipement = {
    id:number,equipment:string,circuit_id:number
}
type Adrenaline = {
    id:number,content:string,circuit_id:number
}
export type Testimonial = {
  id: string;
  author_name: string;
  tour_id: string;
  rating: number;
  comment: string;
  created_at: string;
};
export type Circui_Model = {
        id:number,
        title:string,
        subtitle:string,
        description:string,
        duration:string,
        difficulty:number,
        image:string,
        price:number,
        itinerary:Itinerary[],
        equipment:Equipement[],
        adrenaline: Adrenaline[],
        included: Adrenaline[]
}