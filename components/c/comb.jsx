import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kz759wz2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kz759wz2k"/><line x1="4.5" x2="4.5" y1="10" y2="17.5"/><line x1="8.25" x2="8.25" y1="10" y2="17.5"/><line x1="12" x2="12" y1="10" y2="17.5"/><line x1="15.75" x2="15.75" y1="10" y2="17.5"/><line x1="19.5" x2="19.5" y1="10" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:comb"} {...others} />);
}

export default Component;
