import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fcm6_r9pw.css';
import '../../css/d/dq24pac2n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fcm6_r9pw"/><path class="dq24pac2n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-up"} {...others} />);
}

export default Component;
