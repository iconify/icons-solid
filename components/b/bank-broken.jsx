import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/j/j8udyu5nf.css';
import '../../css/h/ht4_op44b.css';
import '../../css/a/aqk6bvbpp.css';
import '../../css/s/s7et2bcwz.css';
import '../../css/y/ywnlssbrz.css';
import '../../css/r/rmqud4b6f.css';
import '../../css/p/poa7whbpy.css';
import '../../css/s/skomw9bge.css';
import '../../css/g/gfs2urbxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="j8udyu5nf"/><path class="ht4_op44b"/><path class="aqk6bvbpp"/><path class="s7et2bcwz"/><path class="ywnlssbrz"/><path class="rmqud4b6f"/><path class="poa7whbpy"/><path class="skomw9bge"/><path class="gfs2urbxm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bank-broken"} {...others} />);
}

export default Component;
