import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r640nybub.css';
import '../../css/t/tb6api7ex.css';
import '../../css/j/j7mj4cbws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r640nybub"/><path class="tb6api7ex"/><path class="j7mj4cbws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:helicopter"} {...others} />);
}

export default Component;
