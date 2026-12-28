import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h-ktve2pz.css';
import '../../css/p/papn-550i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h-ktve2pz"/><path class="papn-550i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:mouse-right"} {...others} />);
}

export default Component;
