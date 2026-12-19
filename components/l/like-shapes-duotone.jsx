import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s141gpfra.css';
import '../../css/e/esldu3bzv.css';
import '../../css/w/wgep0banq.css';
import '../../css/t/t0evi5bxj.css';
import '../../css/e/e68sc6rbz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s141gpfra"/><path class="esldu3bzv"/></g><path class="wgep0banq"/><path class="t0evi5bxj"/><path class="e68sc6rbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:like-shapes-duotone"} {...others} />);
}

export default Component;
