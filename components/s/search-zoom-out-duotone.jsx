import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e6lxebyiq.css';
import '../../css/h/hvsnwtp1r.css';
import '../../css/j/jud_pkbyg.css';
import '../../css/m/mcqb3tbhr.css';
import '../../css/a/a4kk-vjms.css';
import '../../css/s/s320lmbvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e6lxebyiq"/><path class="hvsnwtp1r"/><path class="jud_pkbyg"/></g><path class="mcqb3tbhr"/><path class="a4kk-vjms"/><path class="s320lmbvi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-out-duotone"} {...others} />);
}

export default Component;
