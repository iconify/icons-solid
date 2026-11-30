import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cr6n4i0ca.css';
import '../../css/d/d9q0sfbvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cr6n4i0ca"/><path class="d9q0sfbvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cylinder"} {...others} />);
}

export default Component;
