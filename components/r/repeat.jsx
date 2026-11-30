import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uvtx-5bgy.css';
import '../../css/a/a_6axljrk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uvtx-5bgy"/><path class="a_6axljrk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:repeat"} {...others} />);
}

export default Component;
