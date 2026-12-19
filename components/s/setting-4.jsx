import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xcf6vebhp.css';
import '../../css/z/zw3g1dq2y.css';
import '../../css/n/ny6ukabye.css';
import '../../css/f/fm8mzvbqi.css';
import '../../css/i/ihfok1scz.css';
import '../../css/s/s0z-_cb4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="xcf6vebhp"/><path class="zw3g1dq2y"/><path class="ny6ukabye"/><path class="fm8mzvbqi"/><path class="ihfok1scz"/><path class="s0z-_cb4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-4"} {...others} />);
}

export default Component;
