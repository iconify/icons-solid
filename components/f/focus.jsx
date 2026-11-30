import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zi7wxccpg.css';
import '../../css/i/iphwh6h1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zi7wxccpg"/><path class="iphwh6h1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:focus"} {...others} />);
}

export default Component;
