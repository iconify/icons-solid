import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/awk-y2mqx.css';
import '../../css/y/yukx6eb0d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="awk-y2mqx"/><circle class="yukx6eb0d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:location-pin"} {...others} />);
}

export default Component;
