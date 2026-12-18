import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/chip62oid.css';
import '../../css/e/ebeyj1bok.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="chip62oid"/><path class="ebeyj1bok"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:whiteboard"} {...others} />);
}

export default Component;
