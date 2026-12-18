import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/byl1q_bep.css';
import '../../css/f/fhfrstb7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="byl1q_bep"/><path class="fhfrstb7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ear"} {...others} />);
}

export default Component;
