import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w9th95bkn.css';
import '../../css/x/x3pk-sbue.css';
import '../../css/a/aex3b8r4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="w9th95bkn"/><path class="x3pk-sbue"/><path class="aex3b8r4e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:burger"} {...others} />);
}

export default Component;
