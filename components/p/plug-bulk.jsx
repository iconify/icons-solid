import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rowk9fd0q.css';
import '../../css/n/nlsjlt4my.css';
import '../../css/x/xu6znnjxi.css';
import '../../css/z/zh-uonblz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rowk9fd0q"/><path class="nlsjlt4my"/><path class="xu6znnjxi"/><path class="zh-uonblz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plug-bulk"} {...others} />);
}

export default Component;
