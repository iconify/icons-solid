import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jcnshfbyx.css';
import '../../css/b/b7w467xyz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jcnshfbyx"/><path class="b7w467xyz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-square-share"} {...others} />);
}

export default Component;
