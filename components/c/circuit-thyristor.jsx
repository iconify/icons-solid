import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i6k4zezzk.css';
import '../../css/n/ngh6fb3fc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="i6k4zezzk"/><path class="ngh6fb3fc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:circuit-thyristor"} {...others} />);
}

export default Component;
