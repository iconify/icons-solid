import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x0xfgh35x.css';
import '../../css/k/kf5glrbvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x0xfgh35x"/><rect class="kf5glrbvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:treasure-chest"} {...others} />);
}

export default Component;
