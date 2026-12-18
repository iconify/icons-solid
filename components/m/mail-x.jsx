import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sfc1z8tra.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/h/ha031ds1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sfc1z8tra"/><path class="pnsb4zi6b"/><path class="ha031ds1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-x"} {...others} />);
}

export default Component;
