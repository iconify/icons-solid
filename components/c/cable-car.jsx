import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j-0y8eb4r.css';
import '../../css/i/i-azmlbjj.css';
import '../../css/s/se3b2-dvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="j-0y8eb4r"/><path class="i-azmlbjj"/><path class="se3b2-dvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cable-car"} {...others} />);
}

export default Component;
