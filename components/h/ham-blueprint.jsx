import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/swd5e1inb.css';
import '../../css/q/qmauy_88m.css';
import '../../css/v/vz09w3i-x.css';
import '../../css/x/xle7bhvch.css';
import '../../css/w/w0ztjqb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="swd5e1inb wm-deco"/><path class="qmauy_88m wm-deco"/><path class="vz09w3i-x wm-k"/><path class="wm-k xle7bhvch"/><path class="w0ztjqb6k wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ham-blueprint"} {...others} />);
}

export default Component;
