import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/q/q-ckkssuv.css';
import '../../css/o/o5vp2hs1w.css';
import '../../css/b/b5cod26ly.css';
import '../../css/r/rmmsx5-8y.css';
import '../../css/p/p1pntkvnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="q-ckkssuv"/><path class="o5vp2hs1w wm-shine"/><path class="b5cod26ly wm-k"/><path class="rmmsx5-8y wm-a"/><path class="p1pntkvnd wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:notepad-text"} {...others} />);
}

export default Component;
