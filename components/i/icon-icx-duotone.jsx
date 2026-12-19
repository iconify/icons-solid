import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r5--jgb5m.css';
import '../../css/u/uvvmodbby.css';
import '../../css/a/ay3fovbvp.css';
import '../../css/h/hi7vs059r.css';
import '../../css/s/sljhc97ao.css';
import '../../css/g/giwj0228v.css';
import '../../css/b/b1df7s3kk.css';
import '../../css/b/b98ji4esw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r5--jgb5m"/><path class="uvvmodbby"/><path class="ay3fovbvp"/><path class="hi7vs059r"/></g><path class="sljhc97ao"/><path class="giwj0228v"/><path class="b1df7s3kk"/><path class="b98ji4esw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:icon-icx-duotone"} {...others} />);
}

export default Component;
