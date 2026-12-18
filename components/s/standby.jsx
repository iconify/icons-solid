import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmj-p_m7v.css';
import '../../css/n/n9w0e9bpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mmj-p_m7v"/><path class="n9w0e9bpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:standby"} {...others} />);
}

export default Component;
