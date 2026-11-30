import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/owfwbsbzp.css';
import '../../css/r/rkva6iobt.css';
import '../../css/o/oafhkz0ay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="owfwbsbzp"/><path class="rkva6iobt"/><path class="oafhkz0ay"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:presentation"} {...others} />);
}

export default Component;
