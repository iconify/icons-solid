import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/snkgj1wge.css';
import '../../css/p/p5gw4-bye.css';
import '../../css/i/i_z7ejbts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="snkgj1wge"/><path class="p5gw4-bye"/><path class="i_z7ejbts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hard-hat"} {...others} />);
}

export default Component;
