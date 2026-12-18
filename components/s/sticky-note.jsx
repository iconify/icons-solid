import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e2d0vwbqo.css';
import '../../css/h/hxq_u1bpu.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="e2d0vwbqo"/><path class="hxq_u1bpu"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-note"} {...others} />);
}

export default Component;
