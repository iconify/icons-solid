import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rg2z6bcje.css';
import '../../css/u/unty8ielj.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rg2z6bcje"/><path class="unty8ielj"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:telescope-ai"} {...others} />);
}

export default Component;
