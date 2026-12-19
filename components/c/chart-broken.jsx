import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qp9pfip5e.css';
import '../../css/q/qpew16_ya.css';
import '../../css/e/e53dvtbqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qp9pfip5e"/><path class="qpew16_ya"/><path class="e53dvtbqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-broken"} {...others} />);
}

export default Component;
