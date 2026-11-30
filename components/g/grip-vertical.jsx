import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cumfr-bgm.css';
import '../../css/t/t21e53h_b.css';
import '../../css/m/mqlwc-ups.css';
import '../../css/i/iglvfzb0e.css';
import '../../css/t/tf-wl_bdz.css';
import '../../css/f/f595y95rk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cumfr-bgm"/><path class="t21e53h_b"/><path class="mqlwc-ups"/><path class="iglvfzb0e"/><path class="tf-wl_bdz"/><path class="f595y95rk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:grip-vertical"} {...others} />);
}

export default Component;
