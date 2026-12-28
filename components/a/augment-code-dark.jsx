import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1mjunbsu.css';
import '../../css/w/w07avqqln.css';
import '../../css/t/tp1lwkbxq.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="n1mjunbsu"><path class="w07avqqln"/><path class="tp1lwkbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:augment-code-dark"} {...others} />);
}

export default Component;
