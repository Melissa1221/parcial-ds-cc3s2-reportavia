import type { ComponentType } from 'react';

interface LoadingProps { loading?: boolean }

export function withLoading<P extends object>(Component: ComponentType<P>) {
  return function Decorated(props: P & LoadingProps) {
    if (props.loading) return <p className="empty">Cargando...</p>;
    return <Component {...props} />;
  };
}
