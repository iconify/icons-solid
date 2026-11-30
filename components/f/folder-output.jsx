import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ivbj4-bzs.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/u/uoq94bjjo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ivbj4-bzs"/><path class="xnsvfbbzp"/><path class="uoq94bjjo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-output"} {...others} />);
}

export default Component;
