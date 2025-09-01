import { Canvas } from "@react-three/fiber";
import "./style.css";
import { Environment, OrbitControls, ScrollControls } from "@react-three/drei";
import MacContainer from "./MacContainer";

const App = () => {
  return (
    <div className="w-full h-screen">
      <div className="navbar line flex gap-5 pt-10 pb-3 absolute top-0 left-1/2 -translate-x-1/2">
        {[
          "iPhone",
          "iPed",
          "ios",
          "Mac",
          "products",
          "services",
          "iPed",
          "ios",
          "Mac",
          "products",
          "services",
        ].map((e) => (
          <a href="" className="text-white font-[400] text-sm capitalize ">
            {e}
          </a>
        ))}
      </div>
      <div className="absolute flex flex-col items-center text-white  top-32 left-1/2 -translate-x-1/2">
        <h3 className="masked text-4xl tracking-tighter font-[700] ">
          MacBook pro.
        </h3>
        <h5 className=""> oh so pro ! </h5>
        <p className="text-center w-3/4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia optio
          voluptatibus.
        </p>
      </div>
      <Canvas camera={{ fov: 12, position: [0, -10, 220] }}>
        {/* <OrbitControls/> */}
        <Environment
          files={[
            "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_09_1k.hdr", //studio
            // "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/rural_asphalt_road_1k.hdr", //normal day
            // "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/satara_night_1k.hdr", //night light
            // "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/sunflowers_puresky_1k.hdr", //farm
            // "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/fireplace_1k.hdr", //fire
            // "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/industrial_sunset_02_puresky_1k.hdr", //sky
          ]}
        />
        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default App;
