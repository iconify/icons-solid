import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nvr0o2b5g.css';
import '../../css/y/y2vkk_jky.css';
import '../../css/s/s4i51q-ia.css';
import '../../css/f/fvkjkxhav.css';
import '../../css/w/wm1sdy4dc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nvr0o2b5g"/><path class="y2vkk_jky"/><path class="s4i51q-ia"/><path class="fvkjkxhav"/><path class="wm1sdy4dc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:harmony-one-outline"} {...others} />);
}

export default Component;
