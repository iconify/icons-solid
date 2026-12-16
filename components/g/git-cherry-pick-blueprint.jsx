import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wefab8rhw.css';
import '../../css/c/cswe9wbdc.css';
import '../../css/q/qmauy_88m.css';
import '../../css/p/pi71o-i-y.css';
import '../../css/q/q1nxbu04o.css';
import '../../css/u/umj2ukbqj.css';
import '../../css/w/wv-e9mgqo.css';
import '../../css/c/cos90flwp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wefab8rhw wm-deco"/><path class="cswe9wbdc wm-deco"/><path class="qmauy_88m wm-deco"/><path class="pi71o-i-y wm-k"/><path class="q1nxbu04o wm-a"/><path class="umj2ukbqj wm-s"/><path class="wm-k wv-e9mgqo"/><path class="cos90flwp wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:git-cherry-pick-blueprint"} {...others} />);
}

export default Component;
