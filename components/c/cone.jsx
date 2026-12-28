import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vs28wimwn.css';
import '../../css/p/p1gsexb0s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vs28wimwn"/><path class="p1gsexb0s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:cone"} {...others} />);
}

export default Component;
