import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jab_5v0nc.css';
import '../../css/a/ar0nxgbmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jab_5v0nc"/><path class="ar0nxgbmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-keys"} {...others} />);
}

export default Component;
