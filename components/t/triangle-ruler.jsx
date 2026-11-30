import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uoknh195u.css';
import '../../css/u/u8571ubrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uoknh195u"/><path class="u8571ubrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:triangle-ruler"} {...others} />);
}

export default Component;
