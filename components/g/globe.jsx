import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/l/ldco8djsu.css';
import '../../css/d/dfq58ibyb.css';
import '../../css/b/b1qahmb_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="ldco8djsu wm-shine"/><path class="dfq58ibyb wm-k"/><path class="b1qahmb_n wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:globe"} {...others} />);
}

export default Component;
