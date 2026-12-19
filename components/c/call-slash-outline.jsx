import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m-vzo2bzt.css';
import '../../css/s/s-tg_912v.css';
import '../../css/u/u7w4hybiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m-vzo2bzt"/><path class="s-tg_912v"/><path class="u7w4hybiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-slash-outline"} {...others} />);
}

export default Component;
