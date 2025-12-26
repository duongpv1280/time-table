'use client'

import { useFetch } from "@/services/hooks/useFetch"
import { Subject } from "@/types"

export interface UpdatePayload {
  id: string,
  subject: Subject,
}

export function useUpdateSubject<Subject>({
  id,
  subject,
}: UpdatePayload) {
  const { data, isLoading, error } = useFetch<Subject>({
    endpoint: `/api/v1/subjects/${id}`,
    method: 'PUT',
    payload: subject,
  })

  return {
    data,
    isLoading,
    error,
  }
}