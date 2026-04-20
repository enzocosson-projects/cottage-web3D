/* eslint-disable react/no-unknown-property */

// import AutoFocusDOF from "./AutoFocusDOF";

import { useAppContext } from "../../Context";
import { CottageEtangs } from "./Cottage-etangs";
import { CottageGalets } from "./Cottage-galets";
import { CottageGoeland } from "./Cottage-goeland";
import { CottageHerbier } from "./Cottage-herbier";
import { CottageLotus } from "./Cottage-lotus";
import { CottageMarais } from "./Cottage-marais";
import { CottageNautic } from "./Cottage-nautic";
import { CottageNid } from "./Cottage-nid";
import { CottageCanopee } from "./Cottage-canopee";
import { CottageHeron } from "./Cottage-heron";

function Cottages() {
  const { handleClick } = useAppContext();

  return (
    <>
      <CottageEtangs
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([8, 10, 20])}
      />

      <CottageGalets
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([8, 10, 20])}
      />
      <CottageGoeland
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageHerbier
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageLotus
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageMarais
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageNautic
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageNid
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageCanopee
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
      <CottageHeron
        position={[0, 0, 0]}
        scale={1}
        onClick={() => handleClick([0, 0, 0])}
      />
    </>
  );
}

export default Cottages;
