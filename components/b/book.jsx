import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/d/dl46zzb3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="dl46zzb3p"/><line x1="9" x2="15" y1="7.5" y2="7.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:book"} {...others} />);
}

export default Component;
