import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tutbvwokj.css';
import '../../css/c/cfi4vnbth.css';
import '../../css/a/aijtng6vz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tutbvwokj"/><path class="cfi4vnbth"/><path class="aijtng6vz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:phone-call"} {...others} />);
}

export default Component;
