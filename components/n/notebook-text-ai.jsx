import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v-8obdj6i.css';
import '../../css/j/jle-35tdx.css';
import '../../css/p/pq_06vbqm.css';
import '../../css/g/g8u14obqh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v-8obdj6i"/><path class="jle-35tdx"/><path class="pq_06vbqm"/><path class="g8u14obqh"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:notebook-text-ai"} {...others} />);
}

export default Component;
