import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p4xmmjysj.css';
import '../../css/v/vdv47vfaw.css';
import '../../css/y/ysrt7yb8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p4xmmjysj"/><path class="vdv47vfaw"/><path class="ysrt7yb8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flask"} {...others} />);
}

export default Component;
