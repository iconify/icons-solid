import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mjhx_yb_c.css';
import '../../css/k/k6h5o9pdd.css';
import '../../css/n/nfdwip0_n.css';
import '../../css/x/xo6wrubge.css';
import '../../css/j/jroy0v1rm.css';
import '../../css/y/ysvw52bkh.css';
import '../../css/l/l4cifb8jl.css';
import '../../css/p/pf1w7eyez.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mjhx_yb_c"/><path class="k6h5o9pdd"/><path class="nfdwip0_n"/><path class="xo6wrubge"/><path class="jroy0v1rm"/><path class="ysvw52bkh"/><path class="l4cifb8jl"/><path class="pf1w7eyez"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"gcp:alloydb"} {...others} />);
}

export default Component;
