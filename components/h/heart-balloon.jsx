import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/eisxcoj2q.css';
import '../../css/f/fsxk9sbyx.css';
import '../../css/l/lbbev1fuv.css';
import '../../css/g/gy5ft-90a.css';
import '../../css/g/gkih0_bvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="eisxcoj2q wm-shadow"/><path class="fsxk9sbyx"/><path class="lbbev1fuv"/><path class="gy5ft-90a wm-shine"/><path class="gkih0_bvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:heart-balloon"} {...others} />);
}

export default Component;
