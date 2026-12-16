import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/ni658yqey.css';
import '../../css/u/uxoeb2b3p.css';
import '../../css/z/z8dxh-q8k.css';
import '../../css/l/l5o7zsz1x.css';
import '../../css/s/swvx27coy.css';
import '../../css/d/d0wy40ooq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ni658yqey wm-deco"/><path class="uxoeb2b3p wm-deco"/><path class="wm-deco z8dxh-q8k"/><path class="l5o7zsz1x wm-k"/><path class="swvx27coy wm-s"/><path class="d0wy40ooq wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-cog-blueprint"} {...others} />);
}

export default Component;
