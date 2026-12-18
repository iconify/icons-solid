import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvn-e4ove.css';
import '../../css/y/y3ja3hbuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qvn-e4ove"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="y3ja3hbuv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hospital"} {...others} />);
}

export default Component;
