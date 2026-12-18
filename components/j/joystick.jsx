import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/emwxknbtj.css';
import '../../css/p/pu3irn6dr.css';
import '../../css/j/jfegs6osm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="emwxknbtj"/><path class="pu3irn6dr"/><path class="jfegs6osm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:joystick"} {...others} />);
}

export default Component;
