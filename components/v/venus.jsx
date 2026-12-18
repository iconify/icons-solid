import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tk70r5bkl.css';
import '../../css/z/zs6wdklmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tk70r5bkl"/><path class="zs6wdklmc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:venus"} {...others} />);
}

export default Component;
