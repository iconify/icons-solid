import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jh-d33clr.css';
import '../../css/g/guhh3f6pt.css';
import '../../css/k/kcsmchbfa.css';
import '../../css/j/j1e7hfbig.css';
import '../../css/s/ssgsj4_yp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jh-d33clr wm-shadow"/><path class="guhh3f6pt"/><path class="kcsmchbfa"/><path class="j1e7hfbig"/><path class="ssgsj4_yp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:key-square"} {...others} />);
}

export default Component;
