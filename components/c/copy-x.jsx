import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bpw9glb3l.css';
import '../../css/v/vrkpbtbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bpw9glb3l"/><path class="vrkpbtbcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:copy-x"} {...others} />);
}

export default Component;
