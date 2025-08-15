import type { MetaRequest } from "~/common/types/meta";

export interface Division {
  id: string;
  name: string;
}

export interface QueryDivision extends MetaRequest<Division> {}
