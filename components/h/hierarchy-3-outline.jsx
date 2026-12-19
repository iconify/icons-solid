import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/doz4-mp1s.css';
import '../../css/r/r0kng74iq.css';
import '../../css/l/lyvy091mr.css';
import '../../css/p/pmx-z4zmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="doz4-mp1s"/><path class="r0kng74iq"/><path class="lyvy091mr"/><path class="pmx-z4zmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-3-outline"} {...others} />);
}

export default Component;
