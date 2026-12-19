import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gv26jduvd.css';
import '../../css/j/jlp-rgb2o.css';
import '../../css/n/n80jo4b-i.css';
import '../../css/h/hfsqtm0vw.css';
import '../../css/s/s6_sxlb0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="gv26jduvd"/><path class="jlp-rgb2o"/><path class="n80jo4b-i"/><path class="hfsqtm0vw"/><path class="s6_sxlb0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:login-broken"} {...others} />);
}

export default Component;
