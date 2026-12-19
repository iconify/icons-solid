import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hq810v-7r.css';
import '../../css/e/e-qkllbsn.css';
import '../../css/o/oknpmnmvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hq810v-7r"/><path class="e-qkllbsn"/><path class="oknpmnmvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-user-broken"} {...others} />);
}

export default Component;
