import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_0q1g2an.css';
import '../../css/k/k1l885b8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z_0q1g2an"/><path class="k1l885b8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:home-pin"} {...others} />);
}

export default Component;
