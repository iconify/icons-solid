import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ybxhqsjyl.css';
import '../../css/l/lloi2ryck.css';
import '../../css/x/xavonvb1n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ybxhqsjyl"/><line x1="6.5" x2="6.5" y1="6.75" y2="10.25"/><line x1="10" x2="10" y1="3.5" y2="10.25"/><circle class="lloi2ryck"/><path class="xavonvb1n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spellcheck"} {...others} />);
}

export default Component;
