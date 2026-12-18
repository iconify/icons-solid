import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kms4itytm.css';
import '../../css/k/kv-qf69_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kms4itytm"/><circle class="kv-qf69_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:corner-radius"} {...others} />);
}

export default Component;
