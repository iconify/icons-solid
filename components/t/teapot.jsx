import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/doa1mxb4v.css';
import '../../css/u/u2f4u8crc.css';
import '../../css/r/ryhryvb7n.css';
import '../../css/r/rqnsckbbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="doa1mxb4v"/><path class="u2f4u8crc"/><path class="ryhryvb7n"/><path class="rqnsckbbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:teapot"} {...others} />);
}

export default Component;
