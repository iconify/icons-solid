import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yiqowwbtk.css';
import '../../css/f/f8pd37bfv.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/p/pg0zff7ln.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yiqowwbtk"/><path class="f8pd37bfv"/><path class="jbxlrgbvx"/><path class="pg0zff7ln"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-3-broken"} {...others} />);
}

export default Component;
