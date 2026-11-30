import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p92j_lbvp.css';
import '../../css/m/mhxppl8az.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p92j_lbvp"/><path class="mhxppl8az"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flag-triangle"} {...others} />);
}

export default Component;
