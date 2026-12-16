import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u_0pf8w0v.css';
import '../../css/x/xtg1bc7ih.css';
import '../../css/w/wufsiwb5k.css';
import '../../css/z/zdp25ti8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="u_0pf8w0v"/><path class="wm-a xtg1bc7ih"/><path class="wufsiwb5k"/><path class="wm-a zdp25ti8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-metal-duo"} {...others} />);
}

export default Component;
