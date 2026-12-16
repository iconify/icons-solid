import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/duye1mb5h.css';
import '../../css/u/um2j3r4gv.css';
import '../../css/r/rrnldlbmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="duye1mb5h"/><path class="um2j3r4gv wm-k"/><path class="rrnldlbmn wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:egg-fried-sketch"} {...others} />);
}

export default Component;
