import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qg-sx0bkd.css';
import '../../css/a/ajf_1kzdt.css';
import '../../css/q/qmauy_88m.css';
import '../../css/b/bybs_4ezy.css';
import '../../css/t/t92p3rboc.css';
import '../../css/y/yirplacck.css';
import '../../css/x/x68v5t6-n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="qg-sx0bkd wm-deco"/><path class="ajf_1kzdt wm-deco"/><path class="qmauy_88m wm-deco"/><path class="bybs_4ezy wm-k"/><path class="t92p3rboc wm-a"/><path class="wm-k yirplacck"/><path class="wm-a x68v5t6-n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-input-blueprint"} {...others} />);
}

export default Component;
