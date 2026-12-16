import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qopotbb1b.css';
import '../../css/u/u2x_09bot.css';
import '../../css/y/y725v-fit.css';
import '../../css/b/b27rq9s_c.css';
import '../../css/w/w23sk1bah.css';
import '../../css/y/y5bm0pzqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="qopotbb1b wm-deco"/><path class="u2x_09bot wm-deco"/><path class="wm-k y725v-fit"/><circle class="b27rq9s_c wm-k"/><circle class="w23sk1bah wm-k"/><path class="wm-a y5bm0pzqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:vacuum-blueprint"} {...others} />);
}

export default Component;
