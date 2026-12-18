import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/po8bvsbei.css';
import '../../css/x/xfatjbbob.css';
import '../../css/d/dygl0op_e.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="po8bvsbei"/><path class="xfatjbbob"/><path class="dygl0op_e"/><path class="jhvqjybjh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:invoice-x"} {...others} />);
}

export default Component;
