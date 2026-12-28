import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pjngxc4-k.css';
import '../../css/h/hvdc9sziu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pjngxc4-k"/><path class="hvdc9sziu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:quote"} {...others} />);
}

export default Component;
