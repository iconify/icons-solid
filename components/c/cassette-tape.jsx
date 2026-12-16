import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/wtmdgbf5n.css';
import '../../css/s/shi82wd7m.css';
import '../../css/j/jttckbchu.css';
import '../../css/a/ag9a38vnm.css';
import '../../css/w/wf_imgbms.css';
import '../../css/m/mwy2m6z_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow wtmdgbf5n"/><path class="shi82wd7m"/><path class="jttckbchu"/><path class="ag9a38vnm"/><path class="wf_imgbms"/><path class="mwy2m6z_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:cassette-tape"} {...others} />);
}

export default Component;
