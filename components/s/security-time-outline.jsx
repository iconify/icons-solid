import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n98w8bclu.css';
import '../../css/e/ezhewh-yo.css';
import '../../css/k/ky-fj85cl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n98w8bclu"/><path class="ezhewh-yo"/><path class="ky-fj85cl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-time-outline"} {...others} />);
}

export default Component;
