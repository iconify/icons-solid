import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/smgd-7oes.css';
import '../../css/h/heezhjoxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="smgd-7oes"/><path class="heezhjoxz"/><line x1="3" x2="7" y1="19.5" y2="19.5"/><line x1="10.5" x2="13.5" y1="19.5" y2="19.5"/><line x1="17" x2="21" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chapters"} {...others} />);
}

export default Component;
