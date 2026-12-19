import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/ffv-oj3ge.css';
import '../../css/z/zuc71qykr.css';
import '../../css/i/i6xm63b5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ffv-oj3ge"/><path class="zuc71qykr"/><path class="i6xm63b5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-right"} {...others} />);
}

export default Component;
