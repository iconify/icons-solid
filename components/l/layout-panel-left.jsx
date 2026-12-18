import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xbjqi69je.css';
import '../../css/c/cfmbiizip.css';
import '../../css/j/jm_h0ybud.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xbjqi69je"/><path class="cfmbiizip"/><path class="jm_h0ybud"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-panel-left"} {...others} />);
}

export default Component;
