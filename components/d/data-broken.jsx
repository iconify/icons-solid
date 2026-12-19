import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq_u0fbgv.css';
import '../../css/h/hbubvpqsi.css';
import '../../css/c/c8hz7ibhg.css';
import '../../css/r/r71ro5bkk.css';
import '../../css/p/pxm31nsma.css';
import '../../css/a/aq_9n2b8q.css';
import '../../css/s/so9hvsbdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qq_u0fbgv"/><path class="hbubvpqsi"/><path class="c8hz7ibhg"/><path class="r71ro5bkk"/><path class="pxm31nsma"/><path class="aq_9n2b8q"/><path class="so9hvsbdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:data-broken"} {...others} />);
}

export default Component;
