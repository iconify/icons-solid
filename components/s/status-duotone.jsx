import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/azsp7zslk.css';
import '../../css/u/u-omk4b_j.css';
import '../../css/k/kxz-nuynn.css';
import '../../css/m/mvj4argei.css';
import '../../css/b/bloypbcag.css';
import '../../css/d/d4i0k5bvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="azsp7zslk"/><path class="u-omk4b_j"/><path class="kxz-nuynn"/></g><path class="mvj4argei"/><path class="bloypbcag"/><path class="d4i0k5bvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:status-duotone"} {...others} />);
}

export default Component;
