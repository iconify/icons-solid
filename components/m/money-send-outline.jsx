import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lrtx_vbvg.css';
import '../../css/l/lyq4aubpg.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/w/ww_q-2b0a.css';
import '../../css/o/o9llizbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lrtx_vbvg"/><path class="lyq4aubpg"/><path class="jm7g4tbqq"/><path class="ww_q-2b0a"/><path class="o9llizbjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-send-outline"} {...others} />);
}

export default Component;
