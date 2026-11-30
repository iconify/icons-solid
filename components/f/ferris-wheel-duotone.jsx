import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/wzbtc512b.css';
import '../../css/r/rc20j6byk.css';
import '../../css/n/n1bkyu2ss.css';
import '../../css/q/qk8f3gb3t.css';
import '../../css/y/ygavnr1rn.css';
import '../../css/b/babqu7b1m.css';
import '../../css/s/snwa5w2zl.css';
import '../../css/f/fmma7fifq.css';
import '../../css/t/tno6_nwxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="wzbtc512b"/><path class="rc20j6byk"/><path class="n1bkyu2ss"/><path class="qk8f3gb3t"/><path class="ygavnr1rn"/><path class="babqu7b1m"/><path class="snwa5w2zl"/><path class="fmma7fifq"/><path class="tno6_nwxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ferris-wheel-duotone"} {...others} />);
}

export default Component;
