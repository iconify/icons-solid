import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmf04ub9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xmf04ub9v"/><line x1="10" x2="15.25" y1="6.25" y2="6.25"/><line x1="13" x2="17" y1="10.25" y2="9.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ski-boot"} {...others} />);
}

export default Component;
