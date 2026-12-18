import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xue3w5bev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xue3w5bev"/><line x1="6.25" x2="17.75" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:greater-than-equal"} {...others} />);
}

export default Component;
