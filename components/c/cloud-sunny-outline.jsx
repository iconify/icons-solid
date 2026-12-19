import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/twsqixbvi.css';
import '../../css/x/x1oloprlz.css';
import '../../css/w/w8h98ccnd.css';
import '../../css/k/kzoiqbcya.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="twsqixbvi"/><path class="x1oloprlz"/><path class="w8h98ccnd"/><path class="kzoiqbcya"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-sunny-outline"} {...others} />);
}

export default Component;
