import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/h/h6165ccio.css';
import '../../css/r/r_1iz0gqi.css';
import '../../css/q/qohddvb3z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="h6165ccio"/><path class="r_1iz0gqi"/><path class="qohddvb3z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cloud-rain-wind"} {...others} />);
}

export default Component;
