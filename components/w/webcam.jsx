import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v-yows1vr.css';
import '../../css/h/hi9gj9h2h.css';
import '../../css/q/q3ez-vtfm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v-yows1vr"/><path class="hi9gj9h2h"/><path class="q3ez-vtfm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:webcam"} {...others} />);
}

export default Component;
