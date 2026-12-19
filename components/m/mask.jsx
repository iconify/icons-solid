import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkxfsqvyg.css';
import '../../css/n/n2epz3bwr.css';
import '../../css/y/yjzwi7bvr.css';
import '../../css/b/bl7xke_5q.css';
import '../../css/o/o8452zrcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dkxfsqvyg"/><path class="n2epz3bwr"/><path class="yjzwi7bvr"/><path class="bl7xke_5q"/><path class="o8452zrcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask"} {...others} />);
}

export default Component;
