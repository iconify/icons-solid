import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g07xedcpp.css';
import '../../css/v/vzduwgdmd.css';
import '../../css/f/fz-eklilx.css';
import '../../css/a/akio1qbfs.css';
import '../../css/c/csk7ci11l.css';
import '../../css/a/aw_25foxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="g07xedcpp wm-shadow"/><path class="vzduwgdmd wm-k"/><path class="fz-eklilx wm-k"/><path class="akio1qbfs wm-k"/><path class="csk7ci11l wm-k"/><path class="aw_25foxk wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:hotel"} {...others} />);
}

export default Component;
