import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mwtsxwu5q.css';
import '../../css/p/p0vj2u-ky.css';
import '../../css/b/b_y2rbbtm.css';
import '../../css/a/aaqctlb6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mwtsxwu5q"/><path class="p0vj2u-ky"/></g><path class="b_y2rbbtm"/><path class="aaqctlb6t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sticker-duotone"} {...others} />);
}

export default Component;
