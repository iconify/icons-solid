import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yagioyb7z.css';
import '../../css/k/kc64labnx.css';
import '../../css/z/z8_8zts4q.css';
import '../../css/h/hpbz5ib1r.css';
import '../../css/s/s94i7_-ey.css';
import '../../css/y/yhvn4xetg.css';
import '../../css/g/geqy1cc1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-a yagioyb7z"/><path class="kc64labnx wm-a"/><path class="wm-a z8_8zts4q"/><path class="hpbz5ib1r wm-k"/><path class="s94i7_-ey wm-k"/><path class="wm-k yhvn4xetg"/><path class="geqy1cc1h wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:sun-snow"} {...others} />);
}

export default Component;
