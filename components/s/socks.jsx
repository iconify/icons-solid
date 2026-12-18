import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/do2q2nahy.css';
import '../../css/t/t2r0b55bv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="do2q2nahy"/><line x1="7" x2="14" y1="6.5" y2="6.5"/><path class="t2r0b55bv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:socks"} {...others} />);
}

export default Component;
