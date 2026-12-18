import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lo4e9vahq.css';
import '../../css/w/wyue656zg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lo4e9vahq"/><path class="wyue656zg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:camera"} {...others} />);
}

export default Component;
