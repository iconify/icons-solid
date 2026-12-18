import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9ubiloym.css';
import '../../css/r/rus9pebka.css';
import '../../css/l/layck3b6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="m9ubiloym"/><circle class="rus9pebka"/><path class="layck3b6d"/><line x1="10.5" x2="13.5" y1="18.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:screen-time"} {...others} />);
}

export default Component;
