import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zq7uu1gio.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/f/fmayadlbe.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="zq7uu1gio"/><path class="dwdj3_b_r"/><path class="fmayadlbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:hu-4x3"} {...others} />);
}

export default Component;
