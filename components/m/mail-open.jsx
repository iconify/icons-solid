import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/itztl5z-m.css';
import '../../css/p/pw7r4acfx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="itztl5z-m"/><path class="pw7r4acfx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-open"} {...others} />);
}

export default Component;
