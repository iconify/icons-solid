import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mmcr7htem.css';
import '../../css/x/xyeb1pbmj.css';
import '../../css/g/glwyvxbvw.css';
import '../../css/h/h5nv_evbf.css';
import '../../css/r/r1lfvacds.css';
import '../../css/x/x3shd4bqz.css';
import '../../css/r/rgn-p-o8m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mmcr7htem"/><path class="xyeb1pbmj"/></g><path class="glwyvxbvw"/><path class="h5nv_evbf"/><path class="r1lfvacds"/><path class="x3shd4bqz"/><path class="rgn-p-o8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chrome-duotone"} {...others} />);
}

export default Component;
