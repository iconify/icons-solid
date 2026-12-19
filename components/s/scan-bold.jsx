import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d238vqndh.css';
import '../../css/x/xfkwyebbc.css';
import '../../css/q/qf0lvyb4b.css';
import '../../css/y/yib7i5bzs.css';
import '../../css/o/ozgfjj1tb.css';
import '../../css/o/or00_tbhx.css';
import '../../css/v/v6msl9b-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d238vqndh"/><path class="xfkwyebbc"/><path class="qf0lvyb4b"/><path class="yib7i5bzs"/><path class="ozgfjj1tb"/><path class="or00_tbhx"/><path class="v6msl9b-b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scan-bold"} {...others} />);
}

export default Component;
