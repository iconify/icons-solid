import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/llfq0kbcy.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/l/l3nu0jxqr.css';
import '../../css/d/d79wdv-nn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="llfq0kbcy"/><path class="s-xpyac_b"/><path class="l3nu0jxqr"/><path class="d79wdv-nn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-minus"} {...others} />);
}

export default Component;
