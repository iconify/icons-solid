import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g053oh4_c.css';
import '../../css/v/vxuliakqr.css';
import '../../css/y/y4_gcgc0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g053oh4_c"/><path class="vxuliakqr"/><path class="y4_gcgc0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:firefighter"} {...others} />);
}

export default Component;
