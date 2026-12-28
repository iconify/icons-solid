import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ix4xzbcsc.css';
import '../../css/f/f4f_17b1r.css';
import '../../css/r/r-fd_tbcc.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ix4xzbcsc"/><path class="f4f_17b1r"/><path class="r-fd_tbcc"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-text-ai"} {...others} />);
}

export default Component;
