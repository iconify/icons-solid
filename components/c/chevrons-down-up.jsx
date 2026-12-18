import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/smc71fb7s.css';
import '../../css/f/fsd93ib2q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="smc71fb7s"/><path class="fsd93ib2q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:chevrons-down-up"} {...others} />);
}

export default Component;
