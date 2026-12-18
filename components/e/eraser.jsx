import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xn-35qm0s.css';
import '../../css/l/llor94z5r.css';
import '../../css/t/t4tse4_6c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xn-35qm0s"/><path class="llor94z5r"/><path class="t4tse4_6c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:eraser"} {...others} />);
}

export default Component;
