import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uvwyxkbmx.css';
import '../../css/z/zrhrlopnh.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/c/ce4_fwbku.css';
import '../../css/s/svljxbu2k.css';
import '../../css/a/aqufngb-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="uvwyxkbmx wm-deco"/><path class="wm-deco zrhrlopnh"/><path class="o7-ag87sb wm-deco"/><path class="ce4_fwbku wm-k"/><path class="svljxbu2k wm-a"/><path class="aqufngb-w wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:printer-check-blueprint"} {...others} />);
}

export default Component;
