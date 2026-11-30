import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rqxy8wb_o.css';
import '../../css/c/caclo1bly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rqxy8wb_o"/><path class="caclo1bly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dna"} {...others} />);
}

export default Component;
