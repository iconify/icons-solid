import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z1j7k2dhf.css';
import '../../css/w/wz2_h6b9e.css';
import '../../css/a/ar60oub-l.css';
import '../../css/u/ung_lr-ni.css';
import '../../css/q/qjvslkisf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow z1j7k2dhf"/><path class="wm-k wz2_h6b9e"/><path class="ar60oub-l wm-k"/><path class="ung_lr-ni wm-k"/><path class="qjvslkisf wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:citrus"} {...others} />);
}

export default Component;
