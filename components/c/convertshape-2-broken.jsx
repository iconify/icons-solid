import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qmrfq2pcq.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';
import '../../css/p/p28uvoboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qmrfq2pcq"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/><path class="p28uvoboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-2-broken"} {...others} />);
}

export default Component;
