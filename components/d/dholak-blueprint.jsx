import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/f/fm__d7bke.css';
import '../../css/q/q2sca4owg.css';
import '../../css/t/tr36jbbho.css';
import '../../css/a/a8ra-un6w.css';
import '../../css/y/yikucyled.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="fm__d7bke wm-deco"/><path class="q2sca4owg wm-deco"/><path class="tr36jbbho wm-deco"/><path class="a8ra-un6w wm-k"/><path class="wm-a yikucyled"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:dholak-blueprint"} {...others} />);
}

export default Component;
