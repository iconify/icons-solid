import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/inv_mmbwa.css';
import '../../css/a/akc8_ccth.css';
import '../../css/l/l9phfdblv.css';
import '../../css/r/rs6p9owkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="inv_mmbwa"/><path class="akc8_ccth wm-a"/><path class="l9phfdblv wm-k"/><path class="rs6p9owkq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-git-sketch"} {...others} />);
}

export default Component;
