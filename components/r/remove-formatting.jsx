import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cy6o6166k.css';
import '../../css/l/lav2m-jvc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cy6o6166k"/><path class="lav2m-jvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:remove-formatting"} {...others} />);
}

export default Component;
