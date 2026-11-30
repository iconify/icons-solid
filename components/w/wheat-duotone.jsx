import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d64lm_bue.css';
import '../../css/s/sd8jibc3d.css';
import '../../css/h/h2e_wwxpv.css';
import '../../css/q/qzvmpzbty.css';
import '../../css/h/h3pfu6bqn.css';
import '../../css/t/tw5c0xb6r.css';
import '../../css/s/s4i06yb0h.css';
import '../../css/p/pzvr1p4kp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d64lm_bue"/><path class="sd8jibc3d"/><path class="h2e_wwxpv"/><path class="qzvmpzbty"/><path class="h3pfu6bqn"/><path class="tw5c0xb6r"/><path class="s4i06yb0h"/><path class="pzvr1p4kp"/><path class="d64lm_bue"/><path class="sd8jibc3d"/><path class="h2e_wwxpv"/><path class="qzvmpzbty"/><path class="h3pfu6bqn"/><path class="tw5c0xb6r"/><path class="s4i06yb0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wheat-duotone"} {...others} />);
}

export default Component;
