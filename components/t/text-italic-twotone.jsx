import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxuoq2znr.css';
import '../../css/w/wr5op1b0a.css';
import '../../css/x/xiknkxb3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hxuoq2znr"/><path class="wr5op1b0a"/><path class="xiknkxb3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:text-italic-twotone"} {...others} />);
}

export default Component;
