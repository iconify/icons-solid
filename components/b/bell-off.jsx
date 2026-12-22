import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fhtsp9bmq.css';
import '../../css/m/m03epfbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fhtsp9bmq"/><path class="m03epfbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:bell-off"} {...others} />);
}

export default Component;
