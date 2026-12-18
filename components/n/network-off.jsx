import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eetaqac7z.css';
import '../../css/w/wd4nwzh_q.css';
import '../../css/p/p-wgtjjbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eetaqac7z"/><rect class="wd4nwzh_q"/><path class="p-wgtjjbq"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:network-off"} {...others} />);
}

export default Component;
