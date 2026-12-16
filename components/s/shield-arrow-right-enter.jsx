import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r7ekhwf_o.css';
import '../../css/u/usqas0bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r7ekhwf_o"/><path class="usqas0bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:shield-arrow-right-enter"} {...others} />);
}

export default Component;
