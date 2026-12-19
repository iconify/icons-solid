import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a9lrzmrsh.css';
import '../../css/e/eza7l-bwd.css';
import '../../css/n/nc8aref3p.css';
import '../../css/c/cjxb4mpjl.css';
import '../../css/s/s_1zxzbxx.css';
import '../../css/g/gl_aqlb4b.css';
import '../../css/w/w2y3kkb6t.css';
import '../../css/j/jer6vx4rv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a9lrzmrsh"/><path class="eza7l-bwd"/><path class="nc8aref3p"/><path class="cjxb4mpjl"/></g><path class="s_1zxzbxx"/><path class="gl_aqlb4b"/><path class="w2y3kkb6t"/><path class="jer6vx4rv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-dislike-duotone"} {...others} />);
}

export default Component;
