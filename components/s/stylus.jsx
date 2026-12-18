import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n54fl_bfz.css';
import '../../css/r/rih961bhl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n54fl_bfz"/><path class="rih961bhl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:stylus"} {...others} />);
}

export default Component;
