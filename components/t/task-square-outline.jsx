import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cmhmqpbnw.css';
import '../../css/z/zagq2os9f.css';
import '../../css/r/rbb-8x5_c.css';
import '../../css/y/yr0wzjbck.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cmhmqpbnw"/><path class="zagq2os9f"/><path class="rbb-8x5_c"/><path class="yr0wzjbck"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:task-square-outline"} {...others} />);
}

export default Component;
