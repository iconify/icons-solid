import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o0ojl1b5c.css';
import '../../css/h/h4ydmgzxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o0ojl1b5c"/><path class="h4ydmgzxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:music-2"} {...others} />);
}

export default Component;
