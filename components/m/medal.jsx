import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qotzanklg.css';
import '../../css/n/npdou0bjw.css';
import '../../css/e/e3qu8bc2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qotzanklg"/><path class="npdou0bjw"/><path class="e3qu8bc2e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:medal"} {...others} />);
}

export default Component;
