declare module "redux-persist/integration/react" {
  import * as React from "react";
  import { Persistor } from "redux-persist";

  interface PersistGateProps {
    loading?: React.ReactNode | null;
    onBeforeLift?: () => void;
    persistor: Persistor;
    children?: React.ReactNode;
  }

  export class PersistGate extends React.Component<PersistGateProps> {}
}
