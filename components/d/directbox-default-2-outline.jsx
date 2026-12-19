import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/q/qqqigybuo.css';
import '../../css/g/gms59b0yi.css';
import '../../css/k/kmf8tacvg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qk74oyv-z"/><path class="qqqigybuo"/><path class="gms59b0yi"/><path class="kmf8tacvg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-2-outline"} {...others} />);
}

export default Component;
