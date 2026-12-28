import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cr31qcdwi.css';
import '../../css/u/ujv4d_bzz.css';
import '../../css/a/azq61t85d.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cr31qcdwi"/><path class="ujv4d_bzz"/><path class="azq61t85d"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-pen-ai"} {...others} />);
}

export default Component;
