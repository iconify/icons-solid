import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y2lhx6m6g.css';
import '../../css/a/af63asbxl.css';
import '../../css/x/xm_d3cbmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y2lhx6m6g"/><line x1="5.5" x2="7.5" y1="7.5" y2="3"/><line x1="9" x2="11" y1="7.5" y2="3"/><path class="af63asbxl"/><path class="xm_d3cbmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:detour"} {...others} />);
}

export default Component;
