import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vlm25rlqo.css';
import '../../css/s/svchwibib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vlm25rlqo"/><path class="svchwibib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:subscript"} {...others} />);
}

export default Component;
