import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/kbxcn2o2j.css';
import '../../css/b/bgcxybbzu.css';
import '../../css/x/xuglic26f.css';
import '../../css/o/omqvnebre.css';
import '../../css/e/estgf3typ.css';
import '../../css/g/gjhrp9b1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGBO6BzbNt" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="kbxcn2o2j"/><path class="bgcxybbzu"/></mask></defs><g mask="url(#SVGBO6BzbNt)"><path class="xuglic26f"/></g><g mask="url(#SVGBO6BzbNt)"><path class="omqvnebre"/></g><path class="estgf3typ"/><path class="gjhrp9b1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:target-arrow"} {...others} />);
}

export default Component;
