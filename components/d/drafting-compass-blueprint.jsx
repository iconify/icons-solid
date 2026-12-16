import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/g/gmzk5te9p.css';
import '../../css/x/x3508ybxe.css';
import '../../css/m/mee3dzblk.css';
import '../../css/b/bw9th_b5s.css';
import '../../css/r/r4sm4sb7i.css';
import '../../css/i/iwpw4sbzk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="gmzk5te9p wm-deco"/><path class="wm-deco x3508ybxe"/><path class="mee3dzblk wm-deco"/><path class="bw9th_b5s wm-k"/><path class="r4sm4sb7i wm-a"/><path class="iwpw4sbzk wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:drafting-compass-blueprint"} {...others} />);
}

export default Component;
