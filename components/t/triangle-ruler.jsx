import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/epix8fbrb.css';
import '../../css/d/ds6qoq36j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="epix8fbrb"/><path class="ds6qoq36j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:triangle-ruler"} {...others} />);
}

export default Component;
