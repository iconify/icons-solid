import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ipr6q5bcz.css';
import '../../css/l/ljtrztbdy.css';
import '../../css/i/if_4z2bqa.css';
import '../../css/f/f0ynk4onc.css';
import '../../css/h/hxj_l9e6a.css';
import '../../css/i/i4guzecau.css';
import '../../css/p/paiqlcboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ipr6q5bcz"/><path class="ljtrztbdy"/><path class="if_4z2bqa"/></g><path class="f0ynk4onc"/><path class="hxj_l9e6a"/><path class="i4guzecau"/><path class="paiqlcboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-time-duotone"} {...others} />);
}

export default Component;
