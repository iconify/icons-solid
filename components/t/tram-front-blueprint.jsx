import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ee4z8vbyu.css';
import '../../css/k/ktcrl9b6v.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/i/i3k827btx.css';
import '../../css/g/gwywyia4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ee4z8vbyu wm-deco"/><path class="ktcrl9b6v wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="i3k827btx wm-k"/><path class="gwywyia4e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tram-front-blueprint"} {...others} />);
}

export default Component;
