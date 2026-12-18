import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tutbvwokj.css';
import '../../css/v/v51ms4goo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tutbvwokj"/><path class="v51ms4goo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:phone-log"} {...others} />);
}

export default Component;
