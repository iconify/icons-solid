import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/i/i-tuzskxp.css';
import '../../css/q/qkpfisbet.css';
import '../../css/l/llllunbwm.css';
import '../../css/s/sn81ksbhv.css';
import '../../css/t/twbzz187n.css';
import '../../css/z/zi5o5mbba.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="i-tuzskxp wm-deco"/><path class="qkpfisbet wm-deco"/><path class="llllunbwm wm-k"/><path class="sn81ksbhv wm-k"/><path class="twbzz187n wm-a"/><path class="wm-a zi5o5mbba"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trumpet-blueprint"} {...others} />);
}

export default Component;
