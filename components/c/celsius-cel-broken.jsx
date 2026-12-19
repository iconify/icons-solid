import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpkwanbjr.css';
import '../../css/n/n717ttbmb.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kpkwanbjr"/><path class="n717ttbmb"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:celsius-cel-broken"} {...others} />);
}

export default Component;
