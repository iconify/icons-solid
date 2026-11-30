import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lzgdrut4a.css';
import '../../css/n/nkhnafjtg.css';
import '../../css/h/hq_gr9j1x.css';
import '../../css/w/weddopsmh.css';
import '../../css/w/whdq212lk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lzgdrut4a"/><path class="nkhnafjtg"/><path class="hq_gr9j1x"/><path class="weddopsmh"/><path class="whdq212lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe-code"} {...others} />);
}

export default Component;
