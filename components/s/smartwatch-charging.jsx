import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l53i_eboy.css';
import '../../css/x/xzyupwbgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="l53i_eboy"/><path class="xzyupwbgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smartwatch-charging"} {...others} />);
}

export default Component;
