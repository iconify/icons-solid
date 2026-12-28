import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iweg9qb_v.css';
import '../../css/p/paqg-5o-y.css';
import '../../css/l/l3fq68bcg.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="iweg9qb_v"/><path class="paqg-5o-y"/><path class="l3fq68bcg"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fingerprint-ai"} {...others} />);
}

export default Component;
