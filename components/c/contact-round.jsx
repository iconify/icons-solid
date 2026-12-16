import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/flzxa6b0l.css';
import '../../css/r/r1jx2bbml.css';
import '../../css/o/oypg0dbiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="flzxa6b0l"/><path class="r1jx2bbml"/><path class="oypg0dbiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:contact-round"} {...others} />);
}

export default Component;
