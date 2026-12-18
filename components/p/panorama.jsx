import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nwpvknbmr.css';
import '../../css/r/rmkb9ibyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nwpvknbmr"/><path class="rmkb9ibyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:panorama"} {...others} />);
}

export default Component;
