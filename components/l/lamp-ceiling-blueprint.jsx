import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/w3bkg9_sb.css';
import '../../css/t/t5rctf5hz.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/r/rp14iqmfa.css';
import '../../css/h/h6_bi0bnd.css';
import '../../css/b/btcj4-xwu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="w3bkg9_sb wm-deco"/><path class="t5rctf5hz wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="rp14iqmfa wm-k"/><path class="h6_bi0bnd wm-a"/><path class="btcj4-xwu wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lamp-ceiling-blueprint"} {...others} />);
}

export default Component;
