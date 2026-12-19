import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kf861cbkw.css';
import '../../css/o/obg401bdk.css';
import '../../css/x/xfb3r5usd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kf861cbkw"/><path class="obg401bdk"/><path class="xfb3r5usd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-10-seconds-bulk"} {...others} />);
}

export default Component;
