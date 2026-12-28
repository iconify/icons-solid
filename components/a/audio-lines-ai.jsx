import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y6lraxwog.css';
import '../../css/i/ixngpbbvm.css';
import '../../css/s/sg_1s0bxu.css';
import '../../css/p/pxjsssbwx.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y6lraxwog"/><path class="ixngpbbvm"/><path class="sg_1s0bxu"/><path class="pxjsssbwx"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:audio-lines-ai"} {...others} />);
}

export default Component;
