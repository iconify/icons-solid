import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hbmekgakb.css';
import '../../css/j/j_v1ybb4w.css';
import '../../css/f/f0y5839td.css';
import '../../css/u/uwujtlb-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hbmekgakb"/><path class="j_v1ybb4w"/></g><path class="f0y5839td"/><path class="uwujtlb-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-3-duotone"} {...others} />);
}

export default Component;
