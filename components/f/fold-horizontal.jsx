import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhk0b1b0w.css';
import '../../css/r/r3b5wp77r.css';
import '../../css/u/ugn1brfce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nhk0b1b0w"/><path class="r3b5wp77r"/><path class="ugn1brfce"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fold-horizontal"} {...others} />);
}

export default Component;
