import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/x/x-h_2dbbs.css';
import '../../css/a/ad1fhbo_z.css';
import '../../css/l/lu0xyti4q.css';
import '../../css/t/t7_k7dbvg.css';
import '../../css/h/h84wtacnv.css';
import '../../css/q/qhp6tpb7t.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="x-h_2dbbs"/><path class="ad1fhbo_z"/><path class="lu0xyti4q"/><path class="t7_k7dbvg"/><path class="h84wtacnv"/><path class="qhp6tpb7t"/><path class="ey-iqibqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:stacks-stx"} {...others} />);
}

export default Component;
