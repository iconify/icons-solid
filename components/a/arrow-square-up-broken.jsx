import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f0jxnpbln.css';
import '../../css/q/qc0mn7hqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f0jxnpbln"/><path class="qc0mn7hqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-square-up-broken"} {...others} />);
}

export default Component;
