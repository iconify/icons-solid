import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nas79acqg.css';
import '../../css/p/p6j85-bwr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nas79acqg"/><path class="p6j85-bwr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:settings-hexagon"} {...others} />);
}

export default Component;
