import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a1szwxs1m.css';
import '../../css/i/i7a7qfbaz.css';
import '../../css/i/i8v8nmcqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a1szwxs1m"/><path class="i7a7qfbaz"/><path class="i8v8nmcqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:air-recirculation"} {...others} />);
}

export default Component;
