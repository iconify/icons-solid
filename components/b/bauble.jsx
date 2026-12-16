import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ar28v2byi.css';
import '../../css/u/utc_3vd8o.css';
import '../../css/r/r-f15_5os.css';
import '../../css/m/muea836fz.css';
import '../../css/t/tb9cugbae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ar28v2byi wm-shadow"/><path class="utc_3vd8o wm-k"/><path class="r-f15_5os wm-k"/><path class="muea836fz wm-shine"/><path class="tb9cugbae wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:bauble"} {...others} />);
}

export default Component;
