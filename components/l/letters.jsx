import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sf4-8pquj.css';
import '../../css/v/vh1ikx1ml.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sf4-8pquj"/><path class="vh1ikx1ml"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:letters"} {...others} />);
}

export default Component;
