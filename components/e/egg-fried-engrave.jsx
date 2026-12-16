import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bq-bddbwy.css';
import '../../css/n/nqzb50hpb.css';
import '../../css/s/s4hojx1vy.css';
import '../../css/i/ivz3btbog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bq-bddbwy wm-k"/><path class="nqzb50hpb wm-shadow"/><path class="s4hojx1vy wm-k"/><path class="ivz3btbog wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:egg-fried-engrave"} {...others} />);
}

export default Component;
