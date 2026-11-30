import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h0d4rzkzy.css';
import '../../css/w/wtr2s9btk.css';
import '../../css/m/mrkxg0bvx.css';
import '../../css/t/tmnyjbzlw.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/h/h6aa2bqxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h0d4rzkzy"/><path class="wtr2s9btk"/><path class="mrkxg0bvx"/><path class="tmnyjbzlw"/><path class="ae-e09b3w"/><path class="h6aa2bqxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:separator-duotone"} {...others} />);
}

export default Component;
