import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/r7owsacul.css';
import '../../css/a/ati-5jsyo.css';
import '../../css/p/pzpf6qbfw.css';
import '../../css/q/q8wkfsbuk.css';
import '../../css/z/zhybnub4h.css';
import '../../css/b/b83hx2bbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="r7owsacul wm-deco"/><path class="ati-5jsyo wm-deco"/><path class="pzpf6qbfw wm-k"/><path class="q8wkfsbuk wm-k"/><path class="wm-a zhybnub4h"/><path class="b83hx2bbd wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:megaphone-off-blueprint"} {...others} />);
}

export default Component;
