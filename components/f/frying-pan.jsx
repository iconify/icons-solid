import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f-xiamqhs.css';
import '../../css/r/r9fvc9bia.css';
import '../../css/h/hhxrfbboi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f-xiamqhs"/><path class="r9fvc9bia"/><path class="hhxrfbboi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:frying-pan"} {...others} />);
}

export default Component;
