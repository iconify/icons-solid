import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjf_wfbgt.css';
import '../../css/u/u0xjm1b3d.css';
import '../../css/j/jo6pj7bdp.css';
import '../../css/g/g_2rfpaoz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zjf_wfbgt"/><path class="u0xjm1b3d"/><path class="jo6pj7bdp"/><path class="g_2rfpaoz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi"} {...others} />);
}

export default Component;
