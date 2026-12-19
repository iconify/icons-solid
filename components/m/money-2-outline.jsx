import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m4wlcoikb.css';
import '../../css/j/j55plsb8f.css';
import '../../css/d/d-gdlijwp.css';
import '../../css/p/ppa2_5sus.css';
import '../../css/q/qubokkb-e.css';
import '../../css/e/ewcri5i3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m4wlcoikb"/><path class="j55plsb8f"/><path class="d-gdlijwp"/><path class="ppa2_5sus"/><path class="qubokkb-e"/><path class="ewcri5i3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-2-outline"} {...others} />);
}

export default Component;
