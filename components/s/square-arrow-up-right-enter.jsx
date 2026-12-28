import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aey04o5og.css';
import '../../css/v/vt4j89-pc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aey04o5og"/><path class="vt4j89-pc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-up-right-enter"} {...others} />);
}

export default Component;
