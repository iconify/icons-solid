import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fgt15yb9p.css';
import '../../css/w/w9alhccul.css';
import '../../css/s/st8wf9byp.css';
import '../../css/h/h4-7gwb0p.css';
import '../../css/d/dr0_4_bzm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fgt15yb9p"/><path class="w9alhccul"/><path class="st8wf9byp"/><path class="h4-7gwb0p"/><path class="dr0_4_bzm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:glass-essetional-outline"} {...others} />);
}

export default Component;
