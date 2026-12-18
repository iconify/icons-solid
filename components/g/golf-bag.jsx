import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8a5g0bvm.css';
import '../../css/g/g_0as5q0x.css';
import '../../css/n/n0s8eobie.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y8a5g0bvm"/><line x1="6" x2="15.5" y1="12" y2="12"/><rect class="g_0as5q0x"/><path class="n0s8eobie"/><line x1="15.5" x2="19.5" y1="10.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:golf-bag"} {...others} />);
}

export default Component;
