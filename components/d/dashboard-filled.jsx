import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rwhli12mf.css';
import '../../css/e/e0_-pb_cg.css';
import '../../css/d/d-2s-qbbv.css';
import '../../css/r/r_c8mikhc.css';
import '../../css/d/dodoedwns.css';
import '../../css/o/o8wt73baz.css';
import '../../css/m/mlyxcpttg.css';
import '../../css/s/smtaiub0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rwhli12mf"/><path class="e0_-pb_cg"/><path class="d-2s-qbbv"/><path class="r_c8mikhc"/><path class="dodoedwns"/><path class="o8wt73baz"/><path class="mlyxcpttg"/><path class="smtaiub0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dashboard-filled"} {...others} />);
}

export default Component;
