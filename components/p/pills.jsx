import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rq8aiwq_v.css';
import '../../css/o/o1t-8vbus.css';
import '../../css/m/mvfan_bjc.css';
import '../../css/n/n2-88ybnr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rq8aiwq_v"/><path class="o1t-8vbus"/><path class="mvfan_bjc"/><path class="n2-88ybnr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pills"} {...others} />);
}

export default Component;
