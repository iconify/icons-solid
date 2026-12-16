import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wqa2vbcgx.css';
import '../../css/x/x6e93t72v.css';
import '../../css/y/yaj1bsb-b.css';
import '../../css/m/mce8dtbsg.css';
import '../../css/n/ndu_xthrx.css';
import '../../css/d/d9tfndqug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco wqa2vbcgx"/><path class="wm-deco x6e93t72v"/><path class="wm-k yaj1bsb-b"/><path class="mce8dtbsg wm-a"/><path class="ndu_xthrx wm-k"/><path class="d9tfndqug wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:undo-2-blueprint"} {...others} />);
}

export default Component;
