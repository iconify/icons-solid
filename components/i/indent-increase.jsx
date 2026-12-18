import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wychwvbfb.css';
import '../../css/i/i9zexcbqk.css';
import '../../css/c/cxdwhvbbb.css';
import '../../css/a/a92o76wzm.css';
import '../../css/i/i5eyn5-ij.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wychwvbfb"/><path class="i9zexcbqk"/><path class="cxdwhvbbb"/><path class="a92o76wzm"/><path class="i5eyn5-ij"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:indent-increase"} {...others} />);
}

export default Component;
