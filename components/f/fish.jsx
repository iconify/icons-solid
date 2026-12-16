import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u3wn5_whc.css';
import '../../css/b/b1n6j1bss.css';
import '../../css/t/to27sp9po.css';
import '../../css/l/llantabjw.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u3wn5_whc"/><path class="b1n6j1bss wm-shine"/><path class="to27sp9po wm-k"/><path class="llantabjw wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:fish"} {...others} />);
}

export default Component;
