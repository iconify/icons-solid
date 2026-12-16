import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i46krnb5l.css';
import '../../css/m/mpe1avbbt.css';
import '../../css/m/mji82gbpb.css';
import '../../css/r/rzipgobzs.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="i46krnb5l"/><path class="mpe1avbbt wm-shine"/><path class="mji82gbpb wm-k"/><path class="rzipgobzs wm-a"/><path class="w49ngccqq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:hard-hat"} {...others} />);
}

export default Component;
