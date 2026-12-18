import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yur-fc_bt.css';
import '../../css/t/tm5yplbsn.css';
import '../../css/b/ban3khbqi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yur-fc_bt"/><path class="tm5yplbsn"/><line x1="12" x2="12" y1="13.75" y2="17.25"/><path class="ban3khbqi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:retro-microphone"} {...others} />);
}

export default Component;
