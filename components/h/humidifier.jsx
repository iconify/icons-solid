import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-fxrgrty.css';
import '../../css/q/q3_dlej5s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t-fxrgrty"/><path class="q3_dlej5s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:humidifier"} {...others} />);
}

export default Component;
