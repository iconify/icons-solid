import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tu5th941w.css';
import '../../css/o/o-ci9h6jr.css';
import '../../css/i/ioaezhcxx.css';
import '../../css/z/zd54uybwl.css';
import '../../css/d/dky_618-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tu5th941w"/><path class="o-ci9h6jr"/><path class="ioaezhcxx"/><path class="zd54uybwl"/><path class="dky_618-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-equal-outline"} {...others} />);
}

export default Component;
