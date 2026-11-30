import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kbq7fmben.css';
import '../../css/i/i32v7c69j.css';
import '../../css/m/mgq_4abir.css';
import '../../css/r/rmxczyt9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kbq7fmben"/><path class="i32v7c69j"/><path class="mgq_4abir"/><path class="rmxczyt9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:earbuds"} {...others} />);
}

export default Component;
