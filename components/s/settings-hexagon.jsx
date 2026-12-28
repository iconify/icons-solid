import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tgmx_0bjm.css';
import '../../css/t/tkrdq-y6u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tgmx_0bjm"/><path class="tkrdq-y6u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:settings-hexagon"} {...others} />);
}

export default Component;
