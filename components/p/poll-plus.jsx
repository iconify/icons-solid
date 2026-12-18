import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zqhc0s2rd.css';
import '../../css/f/f5qvrbbvv.css';
import '../../css/q/qmdwhczvn.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="zqhc0s2rd"/><rect class="f5qvrbbvv"/><rect class="qmdwhczvn"/><path class="s9d8c4bsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:poll-plus"} {...others} />);
}

export default Component;
