import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1mjunbsu.css';
import '../../css/z/zmkw-mbkx.css';
import '../../css/n/nd_k5jy7p.css';

const viewBox = {"width":390,"height":390};
const content = `<g class="n1mjunbsu"><path clip-rule="evenodd" class="zmkw-mbkx"/><path class="nd_k5jy7p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:netlify-dark"} {...others} />);
}

export default Component;
