import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/llifxfb9h.css';
import '../../css/x/xfbuu-bue.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/y/y0sg-8b-r.css';
import '../../css/w/wrm4s5bqy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="llifxfb9h wm-deco"/><path class="wm-deco xfbuu-bue"/><path class="rbzq4bjzv wm-deco"/><path class="wm-k y0sg-8b-r"/><path class="wm-a wrm4s5bqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ladybug-blueprint"} {...others} />);
}

export default Component;
