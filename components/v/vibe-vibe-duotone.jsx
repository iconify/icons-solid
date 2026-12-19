import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yr1q2-bpm.css';
import '../../css/y/yovohjbid.css';
import '../../css/e/end9zsdfo.css';
import '../../css/x/xtot0rbiz.css';
import '../../css/e/e-ycsdbhc.css';
import '../../css/n/nv96cpdhv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yr1q2-bpm"/><path class="yovohjbid"/><path class="end9zsdfo"/></g><path class="xtot0rbiz"/><path class="e-ycsdbhc"/><path class="nv96cpdhv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vibe-vibe-duotone"} {...others} />);
}

export default Component;
