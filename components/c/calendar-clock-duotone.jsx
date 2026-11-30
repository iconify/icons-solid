import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rbf71njxc.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/f/fbas2enip.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/e/ejvp05bsm.css';
import '../../css/x/xda03bcnj.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rbf71njxc"/><path class="tvo4jqbvm"/><path class="fbas2enip"/><path class="a8cyhwbdj"/><path class="ejvp05bsm"/><path class="xda03bcnj"/><path class="q7kpryb3v"/><path class="tvo4jqbvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-clock-duotone"} {...others} />);
}

export default Component;
