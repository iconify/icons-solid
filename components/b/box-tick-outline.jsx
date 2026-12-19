import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/to37xebmg.css';
import '../../css/u/u7an3_03p.css';
import '../../css/x/x3d8p9fpz.css';
import '../../css/g/gq3-2nb4o.css';
import '../../css/m/me_ed-bkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="to37xebmg"/><path class="u7an3_03p"/><path class="x3d8p9fpz"/><path class="gq3-2nb4o"/><path class="me_ed-bkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-tick-outline"} {...others} />);
}

export default Component;
