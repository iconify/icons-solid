import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/s/s409-cb6x.css';
import '../../css/u/u81z0bb4v.css';
import '../../css/n/nf04fcbky.css';
import '../../css/e/evw36hbvo.css';
import '../../css/g/gxjayysnl.css';
import '../../css/v/vr57sgb0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="s409-cb6x wm-deco"/><path class="u81z0bb4v wm-deco"/><path class="nf04fcbky wm-deco"/><path class="evw36hbvo wm-k"/><path class="gxjayysnl wm-a"/><path class="vr57sgb0t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lungs-blueprint"} {...others} />);
}

export default Component;
