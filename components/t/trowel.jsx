import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tba5z8bpb.css';
import '../../css/o/opcmpfbau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tba5z8bpb"/><path class="opcmpfbau"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:trowel"} {...others} />);
}

export default Component;
