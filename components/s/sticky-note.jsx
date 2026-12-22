import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xoc8k9bta.css';
import '../../css/e/e5qmg7tch.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xoc8k9bta"/><path class="e5qmg7tch"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-note"} {...others} />);
}

export default Component;
