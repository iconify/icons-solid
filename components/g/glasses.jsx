import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lyrz_wb1e.css';
import '../../css/r/rll8lyx3j.css';
import '../../css/w/w2ioqgprf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lyrz_wb1e"/><path class="rll8lyx3j"/><path class="w2ioqgprf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:glasses"} {...others} />);
}

export default Component;
