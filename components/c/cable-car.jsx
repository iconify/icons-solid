import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/msrg24ijd.css';
import '../../css/i/ix2iojbky.css';
import '../../css/p/pyxblea5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="msrg24ijd"/><path class="ix2iojbky"/><path class="pyxblea5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cable-car"} {...others} />);
}

export default Component;
