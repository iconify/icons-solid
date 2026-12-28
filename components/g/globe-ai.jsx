import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f3axk0bnn.css';
import '../../css/n/nd582ybvh.css';
import '../../css/r/rji-dacmb.css';
import '../../css/f/fj-_i1blt.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f3axk0bnn"/><path class="nd582ybvh"/><path class="rji-dacmb"/><path class="fj-_i1blt"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe-ai"} {...others} />);
}

export default Component;
