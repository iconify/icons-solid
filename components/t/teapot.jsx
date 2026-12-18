import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ek9o5k4jz.css';
import '../../css/u/u2f4u8crc.css';
import '../../css/f/fyj_d7bbs.css';
import '../../css/z/zzogdba_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ek9o5k4jz"/><path class="u2f4u8crc"/><path class="fyj_d7bbs"/><path class="zzogdba_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:teapot"} {...others} />);
}

export default Component;
