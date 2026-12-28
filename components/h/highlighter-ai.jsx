import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dr8ma0aff.css';
import '../../css/x/x8wut0kjs.css';
import '../../css/j/j8mhj0yfm.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dr8ma0aff"/><path class="x8wut0kjs"/><path class="j8mhj0yfm"/><path class="jpu8wybpy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:highlighter-ai"} {...others} />);
}

export default Component;
