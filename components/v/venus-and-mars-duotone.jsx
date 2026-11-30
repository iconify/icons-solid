import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/n/nuugr4b2c.css';
import '../../css/z/z475fobui.css';
import '../../css/p/ptzrygbau.css';
import '../../css/v/v68k3cb_e.css';
import '../../css/x/xjco7dvhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="nuugr4b2c"/><path class="z475fobui"/><path class="ptzrygbau"/><path class="v68k3cb_e"/><path class="xjco7dvhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:venus-and-mars-duotone"} {...others} />);
}

export default Component;
