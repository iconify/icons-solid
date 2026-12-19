import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/j/j55plsb8f.css';
import '../../css/l/lrp0lacld.css';
import '../../css/j/j95mdjblc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="j55plsb8f"/><path class="lrp0lacld"/><path class="j95mdjblc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-outline"} {...others} />);
}

export default Component;
