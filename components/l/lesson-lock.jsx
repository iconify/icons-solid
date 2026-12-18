import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks-nycc4y.css';
import '../../css/k/kzd9hi32j.css';
import '../../css/y/yd5prybti.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ks-nycc4y"/><path class="kzd9hi32j"/><line x1="3" x2="11" y1="20.5" y2="20.5"/><path class="yd5prybti"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lesson-lock"} {...others} />);
}

export default Component;
