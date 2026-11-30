import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmxzxmb5e.css';
import '../../css/r/r0uepcbiy.css';
import '../../css/q/qxl1l_8-u.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/t/td9izue3p.css';
import '../../css/u/uilgr-blv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmxzxmb5e"/><path class="r0uepcbiy"/><path class="qxl1l_8-u"/><path class="l1f8f8wpk"/><path class="td9izue3p"/><path class="uilgr-blv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grid-2x2-plus-duotone"} {...others} />);
}

export default Component;
