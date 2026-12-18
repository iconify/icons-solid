import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h0u2n4b6o.css';
import '../../css/v/vdv47vfaw.css';
import '../../css/l/l5nsmlb-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h0u2n4b6o"/><path class="vdv47vfaw"/><path class="l5nsmlb-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flask-round"} {...others} />);
}

export default Component;
