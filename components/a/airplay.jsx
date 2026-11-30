import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0mt4jbvi.css';
import '../../css/t/tuv6k0bcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v0mt4jbvi"/><path class="tuv6k0bcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:airplay"} {...others} />);
}

export default Component;
