import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/akcsavbgz.css';
import '../../css/e/ejl607brr.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="akcsavbgz"/><path class="ejl607brr"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paintbrush-ai"} {...others} />);
}

export default Component;
