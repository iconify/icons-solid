import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s9rctbcxu.css';
import '../../css/v/v9pzs5b9c.css';
import '../../css/y/y-rfydb1x.css';
import '../../css/w/w_6z4lbxl.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s9rctbcxu"/><path class="v9pzs5b9c"/><path class="y-rfydb1x"/><path class="w_6z4lbxl"/><path class="qeb0icuyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:message-circle-ai"} {...others} />);
}

export default Component;
