import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxheyrbzq.css';
import '../../css/i/ipf-3fb9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wxheyrbzq"/><path class="ipf-3fb9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:save-check"} {...others} />);
}

export default Component;
