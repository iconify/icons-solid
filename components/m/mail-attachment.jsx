import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/k/kold5mtdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u31k43wmz"/><path class="kold5mtdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-attachment"} {...others} />);
}

export default Component;
