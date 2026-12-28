import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v-yows1vr.css';
import '../../css/g/grskbhb8n.css';
import '../../css/q/q30qa9gmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v-yows1vr"/><path class="grskbhb8n"/><path class="q30qa9gmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:webcam"} {...others} />);
}

export default Component;
