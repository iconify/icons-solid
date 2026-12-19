import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x_ax1ybgf.css';
import '../../css/u/u3cfndb1w.css';
import '../../css/f/f8rni_w0d.css';
import '../../css/n/nk72yr81a.css';
import '../../css/l/lrqljhbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x_ax1ybgf"/><path class="u3cfndb1w"/></g><path class="f8rni_w0d"/><path class="nk72yr81a"/><path class="lrqljhbiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aquarius-duotone"} {...others} />);
}

export default Component;
