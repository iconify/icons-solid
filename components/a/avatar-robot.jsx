import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kbelt3bth.css';
import '../../css/w/wyatkprlj.css';
import '../../css/f/f2z4y_bet.css';
import '../../css/q/ql5s_1jpv.css';
import '../../css/x/xqdhc9bwn.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kbelt3bth"/><path class="wyatkprlj"/><path class="f2z4y_bet wm-shine"/><path class="ql5s_1jpv wm-k"/><path class="wm-a xqdhc9bwn"/><path class="wb3c7x6fa wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-robot"} {...others} />);
}

export default Component;
