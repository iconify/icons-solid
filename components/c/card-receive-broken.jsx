import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yl8l3mumv.css';
import '../../css/o/oilpl36ld.css';
import '../../css/f/fldn26bwk.css';
import '../../css/r/r9lbi9bqf.css';
import '../../css/e/evpfpabnw.css';
import '../../css/m/mvawa_bgi.css';
import '../../css/j/jcf5yeb3a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yl8l3mumv"/><path class="oilpl36ld"/><path class="fldn26bwk"/><path class="r9lbi9bqf"/><path class="evpfpabnw"/><path class="mvawa_bgi"/><path class="jcf5yeb3a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-receive-broken"} {...others} />);
}

export default Component;
