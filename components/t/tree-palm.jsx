import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qe16v4bsg.css';
import '../../css/l/l47rxtbrd.css';
import '../../css/x/xm1oxsb4v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qe16v4bsg"/><path class="l47rxtbrd"/><path class="xm1oxsb4v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tree-palm"} {...others} />);
}

export default Component;
