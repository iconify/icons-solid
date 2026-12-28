import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/swi8rgbuv.css';
import '../../css/o/o4z88li8j.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="swi8rgbuv"/><path class="o4z88li8j"/><path class="fvd6inbjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:reply-ai"} {...others} />);
}

export default Component;
