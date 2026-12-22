import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zw4l3771n.css';
import '../../css/w/wn7faachw.css';
import '../../css/q/qwh7k8bbv.css';
import '../../css/h/h5tx_kbvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="zw4l3771n"/><path class="wn7faachw"/><path class="qwh7k8bbv"/><path class="h5tx_kbvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:workflow"} {...others} />);
}

export default Component;
