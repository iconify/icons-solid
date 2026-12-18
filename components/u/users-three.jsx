import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x629k6jsu.css';
import '../../css/t/tgqqmcb6k.css';
import '../../css/h/he5ndc9qv.css';
import '../../css/d/dmhry_s3t.css';
import '../../css/l/ll25iwa8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="x629k6jsu"/><path class="tgqqmcb6k"/><circle class="he5ndc9qv"/><circle class="dmhry_s3t"/><path class="ll25iwa8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:users-three"} {...others} />);
}

export default Component;
