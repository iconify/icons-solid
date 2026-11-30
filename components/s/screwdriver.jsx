import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ufvywebkz.css';
import '../../css/h/h7y44o-iu.css';
import '../../css/h/h06v5nbcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ufvywebkz"/><path class="h7y44o-iu"/><path class="h06v5nbcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:screwdriver"} {...others} />);
}

export default Component;
