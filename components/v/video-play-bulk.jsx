import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cen3aibkt.css';
import '../../css/c/ctrl_yvii.css';
import '../../css/g/gshymfblm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cen3aibkt"/><path class="ctrl_yvii"/><path class="gshymfblm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-play-bulk"} {...others} />);
}

export default Component;
