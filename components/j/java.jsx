import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xxo8-9btb.css';
import '../../css/w/wzmmo7-fu.css';
import '../../css/y/yxxrbvo_w.css';
import '../../css/h/hnzl5ovqc.css';
import '../../css/l/lzled6blo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xxo8-9btb"/><path class="wzmmo7-fu"/><path class="yxxrbvo_w"/><path class="hnzl5ovqc"/><path class="lzled6blo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:java"} {...others} />);
}

export default Component;
