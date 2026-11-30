import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fi-32k4bx.css';
import '../../css/e/eh38mgbok.css';
import '../../css/f/f-hv-ob7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fi-32k4bx"/><path class="eh38mgbok"/><path class="f-hv-ob7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:search-code"} {...others} />);
}

export default Component;
