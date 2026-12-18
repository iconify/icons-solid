import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h0krthb9p.css';
import '../../css/e/euez_hjar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h0krthb9p"/><path class="euez_hjar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-up-down"} {...others} />);
}

export default Component;
