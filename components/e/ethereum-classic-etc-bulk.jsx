import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r6m5o3lql.css';
import '../../css/o/ony9j0qwr.css';
import '../../css/d/d1n9thrpc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r6m5o3lql"/><path class="ony9j0qwr"/><path class="d1n9thrpc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ethereum-classic-etc-bulk"} {...others} />);
}

export default Component;
