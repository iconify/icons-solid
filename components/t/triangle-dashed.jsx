import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qqulivben.css';
import '../../css/s/sx-_hsbke.css';
import '../../css/n/nwujytuyj.css';
import '../../css/m/m8-elpbbq.css';
import '../../css/o/oi32r5bgq.css';
import '../../css/t/tam4vobis.css';
import '../../css/f/ffdd2dq0u.css';
import '../../css/d/dc-q1nbee.css';
import '../../css/w/wn3cl1ele.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qqulivben"/><path class="sx-_hsbke"/><path class="nwujytuyj"/><path class="m8-elpbbq"/><path class="oi32r5bgq"/><path class="tam4vobis"/><path class="ffdd2dq0u"/><path class="dc-q1nbee"/><path class="wn3cl1ele"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:triangle-dashed"} {...others} />);
}

export default Component;
