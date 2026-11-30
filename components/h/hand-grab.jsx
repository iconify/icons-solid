import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l3yf0kb9l.css';
import '../../css/w/wh0bo2bro.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="l3yf0kb9l"/><path class="wh0bo2bro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hand-grab"} {...others} />);
}

export default Component;
