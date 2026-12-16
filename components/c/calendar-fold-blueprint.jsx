import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/kqxebobai.css';
import '../../css/x/x09zkcj2l.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/w/wwdwrobzy.css';
import '../../css/h/hinit6bnp.css';
import '../../css/i/if8scnbfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="kqxebobai wm-deco"/><path class="wm-deco x09zkcj2l"/><path class="cf3uzcrzx wm-deco"/><path class="wm-k wwdwrobzy"/><path class="hinit6bnp wm-a"/><path class="if8scnbfc wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:calendar-fold-blueprint"} {...others} />);
}

export default Component;
