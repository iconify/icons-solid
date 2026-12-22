import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/au90mvb_f.css';
import '../../css/a/au79oibop.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="au90mvb_f"/><path class="au79oibop"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-area"} {...others} />);
}

export default Component;
