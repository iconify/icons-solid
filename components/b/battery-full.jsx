import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5-a-fbjt.css';
import '../../css/h/h51x-o_ru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="m5-a-fbjt"/><path class="h51x-o_ru"/><line x1="7" x2="7" y1="10" y2="14"/><line x1="10.5" x2="10.5" y1="10" y2="14"/><line x1="14" x2="14" y1="10" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:battery-full"} {...others} />);
}

export default Component;
