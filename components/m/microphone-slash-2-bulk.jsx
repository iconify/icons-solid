import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ruxu-8b3i.css';
import '../../css/r/r6q4tubwr.css';
import '../../css/n/ncsej8ept.css';
import '../../css/m/mrsdabjuk.css';
import '../../css/i/i58vyeb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ruxu-8b3i"/><path class="r6q4tubwr"/><path class="ncsej8ept"/><path class="mrsdabjuk"/><path class="i58vyeb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-2-bulk"} {...others} />);
}

export default Component;
