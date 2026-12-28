import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/puf__-qcg.css';
import '../../css/u/ux1f_-bbj.css';
import '../../css/j/j9vsk2b8a.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="puf__-qcg"/><path class="ux1f_-bbj"/><path class="j9vsk2b8a"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:function-ai"} {...others} />);
}

export default Component;
