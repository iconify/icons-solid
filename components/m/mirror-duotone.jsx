import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/ae9yjihfn.css';
import '../../css/d/djky4cbkr.css';
import '../../css/c/c0k1k_b-f.css';
import '../../css/v/vp02fwe-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ae9yjihfn"/><path class="djky4cbkr"/></g><path class="c0k1k_b-f"/><path class="vp02fwe-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mirror-duotone"} {...others} />);
}

export default Component;
