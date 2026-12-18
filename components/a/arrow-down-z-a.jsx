import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l8pqsacur.css';
import '../../css/i/iy4481cjf.css';
import '../../css/w/w6_mqycxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l8pqsacur"/><path class="iy4481cjf"/><path class="w6_mqycxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:arrow-down-z-a"} {...others} />);
}

export default Component;
