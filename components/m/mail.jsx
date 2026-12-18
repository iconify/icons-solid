import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/i/ie2r3g9yi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sfuyqj3rc"/><path class="ie2r3g9yi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail"} {...others} />);
}

export default Component;
