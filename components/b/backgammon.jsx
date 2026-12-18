import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mrqc7nh_b.css';
import '../../css/u/u5_sxyb3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mrqc7nh_b"/><line x1="12" x2="12" y1="4" y2="20"/><path class="u5_sxyb3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:backgammon"} {...others} />);
}

export default Component;
