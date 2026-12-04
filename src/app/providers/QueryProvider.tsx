import {
    QueryClient,
    QueryClientProvider,
  } from "@tanstack/react-query";
  
  interface Props {
    children: React.ReactNode;
  }
  
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
  
  const QueryProvider = ({ children }: Props) => {
    return (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );
  };
  
  export default QueryProvider;