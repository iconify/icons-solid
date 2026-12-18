import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rsih25b7b.css';
import '../../css/w/wsu8fhb1q.css';
import '../../css/i/ilvur9k7y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rsih25b7b"/><path class="wsu8fhb1q"/><path class="ilvur9k7y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paint-bucket"} {...others} />);
}

export default Component;
