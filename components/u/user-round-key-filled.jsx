import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/heyn7ccrm.css';
import '../../css/o/ogze2h14d.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/c/cj4chmqhg.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/j/j83a9lb2s.css';
import '../../css/l/lpjnsbbun.css';
import '../../css/u/uqsj29fxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="heyn7ccrm"/><path class="ogze2h14d"/><path class="jftc9fpkx"/><path class="cj4chmqhg"/><path class="d5t4g0b0x"/><path class="j83a9lb2s"/><path class="lpjnsbbun"/><path class="uqsj29fxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-key-filled"} {...others} />);
}

export default Component;
