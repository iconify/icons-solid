import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/inph1_bfc.css';
import '../../css/x/xxnq65bxe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="inph1_bfc"/><path class="xxnq65bxe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:award"} {...others} />);
}

export default Component;
