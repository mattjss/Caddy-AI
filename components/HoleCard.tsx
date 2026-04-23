import { Dimensions, View } from "react-native";
import { Hole } from "../types/course";
import CaddieBriefing from "./CaddieBriefing";
import HoleVisual from "./HoleVisual";

interface Props {
  hole: Hole;
  isActive: boolean;
}

export default function HoleCard({ hole, isActive }: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: "#091a10" }}>
      <View style={{ flex: 0.52 }}>
        <HoleVisual
          hole={hole.hole}
          par={hole.par}
          yardageChampionship={hole.yardage_championship}
          yardageRegular={hole.yardage_regular}
          isActive={isActive}
        />
      </View>
      <View style={{ flex: 0.48 }}>
        <CaddieBriefing hole={hole} isActive={isActive} />
      </View>
    </View>
  );
}
