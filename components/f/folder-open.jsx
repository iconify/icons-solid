import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h2rw5lzev.css';
import '../../css/u/usrk-0byj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h2rw5lzev"/><path class="usrk-0byj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-open"} {...others} />);
}

export default Component;
