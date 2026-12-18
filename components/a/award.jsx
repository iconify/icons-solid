import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ahz1vyb8d.css';
import '../../css/r/rs-d_y_0o.css';
import '../../css/a/a1yyu0b7q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ahz1vyb8d"/><circle class="rs-d_y_0o"/><path class="a1yyu0b7q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:award"} {...others} />);
}

export default Component;
