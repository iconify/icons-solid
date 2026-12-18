import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jarr2x4vr.css';
import '../../css/p/p-g8g0blb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jarr2x4vr"/><path class="p-g8g0blb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe-stand"} {...others} />);
}

export default Component;
