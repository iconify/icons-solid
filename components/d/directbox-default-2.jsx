import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-bm-6g9s.css';
import '../../css/c/cr3iw90du.css';
import '../../css/j/j3j5pbled.css';
import '../../css/t/t4vj2_bfj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y-bm-6g9s"/><path class="cr3iw90du"/><path class="j3j5pbled"/><path class="t4vj2_bfj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-2"} {...others} />);
}

export default Component;
