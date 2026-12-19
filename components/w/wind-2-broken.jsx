import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/x0l-41b8r.css';
import '../../css/q/qlne5dzwl.css';
import '../../css/o/of5t2_7mj.css';
import '../../css/j/j2yaqpb1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="x0l-41b8r"/><path class="qlne5dzwl"/><path class="of5t2_7mj"/><path class="j2yaqpb1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-2-broken"} {...others} />);
}

export default Component;
