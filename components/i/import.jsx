import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pthilxbgs.css';
import '../../css/i/ie4s8frle.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pthilxbgs"/><path class="ie4s8frle"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:import"} {...others} />);
}

export default Component;
