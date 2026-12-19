import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/veflap-we.css';
import '../../css/h/hi4hii2yy.css';
import '../../css/y/yjzwi7bvr.css';
import '../../css/b/bl7xke_5q.css';
import '../../css/o/o8452zrcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="veflap-we"/><path class="hi4hii2yy"/><path class="yjzwi7bvr"/><path class="bl7xke_5q"/><path class="o8452zrcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-broken"} {...others} />);
}

export default Component;
