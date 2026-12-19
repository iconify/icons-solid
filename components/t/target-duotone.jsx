import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/w/w97q4_tgk.css';
import '../../css/y/y_l2wyb_w.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/d/dtokaqfhl.css';
import '../../css/d/det241qwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dlkt7j5jj"/><path class="w97q4_tgk"/><path class="y_l2wyb_w"/></g><path class="hplwf0ofs"/><path class="dtokaqfhl"/><path class="det241qwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:target-duotone"} {...others} />);
}

export default Component;
