import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/lmsx43b_f.css';
import '../../css/r/rb17ccujj.css';
import '../../css/p/pa6ys7b2j.css';
import '../../css/o/o2iy_kq4q.css';
import '../../css/g/gx-m2dw3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="lmsx43b_f wm-shadow"/><path class="rb17ccujj"/><path class="pa6ys7b2j"/><path class="o2iy_kq4q"/><path class="gx-m2dw3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:crutch"} {...others} />);
}

export default Component;
