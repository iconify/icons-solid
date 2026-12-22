import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d0dsjacqt.css';
import '../../css/p/p7t0uwbxz.css';
import '../../css/i/ing_umpzs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="d0dsjacqt"/><path class="p7t0uwbxz"/><path class="ing_umpzs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-pen"} {...others} />);
}

export default Component;
