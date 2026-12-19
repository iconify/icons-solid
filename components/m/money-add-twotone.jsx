import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/l/l0qpi1zur.css';
import '../../css/m/mvmpc84ke.css';
import '../../css/y/y9ktj1b2o.css';
import '../../css/w/wa-hoobin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="l0qpi1zur"/><path class="mvmpc84ke"/><path class="y9ktj1b2o"/><path class="wa-hoobin"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-add-twotone"} {...others} />);
}

export default Component;
