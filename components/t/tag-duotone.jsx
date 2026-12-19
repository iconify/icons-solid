import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zqgaz9b1d.css';
import '../../css/p/p64wffhvd.css';
import '../../css/l/l61gksb_v.css';
import '../../css/e/e1yqensui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zqgaz9b1d"/><path class="p64wffhvd"/></g><path class="l61gksb_v"/><path class="e1yqensui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-duotone"} {...others} />);
}

export default Component;
