import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_4--m-4l.css';
import '../../css/p/p5cve2bgh.css';
import '../../css/m/m-ghnpsnw.css';
import '../../css/x/x3bnw-b7g.css';
import '../../css/k/k2_lkubhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_4--m-4l"/><path class="p5cve2bgh"/><path class="m-ghnpsnw"/><path class="x3bnw-b7g"/><path class="k2_lkubhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bus"} {...others} />);
}

export default Component;
