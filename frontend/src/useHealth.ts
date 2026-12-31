import { useQuery } from '@tanstack/react-query'
import { checkHealth, type Check } from './health'

export const intervalSeconds = 30
const historyLimit = 5

export function useHealth(automatic: boolean) {
  return useQuery({
    queryKey: ['api-health'],
    async queryFn({ client, queryKey, signal }) {
      const check = await checkHealth(signal)
      const previous = client.getQueryData<Check[]>(queryKey) ?? []
      return [check, ...previous].slice(0, historyLimit)
    },
    networkMode: 'always', // The local API can work without internet access.
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchInterval: automatic ? intervalSeconds * 1000 : false,
    retry: false,
  })
}
