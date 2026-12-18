import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7x5_1bej.css';
import '../../css/x/xf4greboa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f7x5_1bej"/><line x1="7" x2="17" y1="10.5" y2="10.5"/><path class="xf4greboa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tooltip-question"} {...others} />);
}

export default Component;
