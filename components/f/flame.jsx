import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/ctk-6kavo.css';
import '../../css/u/uaeiguafl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ctk-6kavo"/><path class="uaeiguafl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flame"} {...others} />);
}

export default Component;
