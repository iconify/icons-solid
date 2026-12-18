import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kydrvza-i.css';
import '../../css/h/hcp0_8gja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kydrvza-i"/><path class="hcp0_8gja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-user"} {...others} />);
}

export default Component;
