import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/a5mcbpb2p.css';
import '../../css/k/kv_8dcbvk.css';
import '../../css/w/w3ma2_bbe.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/l/l0qpi1zur.css';
import '../../css/m/mvmpc84ke.css';
import '../../css/y/y9ktj1b2o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="a5mcbpb2p"/><path class="kv_8dcbvk"/><path class="w3ma2_bbe"/><path class="h7wqe9wcf"/><path class="l0qpi1zur"/><path class="mvmpc84ke"/><path class="y9ktj1b2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-add-broken"} {...others} />);
}

export default Component;
