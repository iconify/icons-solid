import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qww-eqbwc.css';
import '../../css/m/mj_5lrbto.css';
import '../../css/o/o2nimab3e.css';
import '../../css/a/a3u9s1aay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qww-eqbwc"/><path class="mj_5lrbto"/><path class="o2nimab3e"/><path class="a3u9s1aay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ftx-token-ftt-bulk"} {...others} />);
}

export default Component;
