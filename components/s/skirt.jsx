import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q5d2f9bim.css';
import '../../css/q/qeueyxbko.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="q5d2f9bim"/><path class="qeueyxbko"/><line x1="10.5" x2="9" y1="7" y2="20"/><line x1="13.5" x2="15" y1="7" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skirt"} {...others} />);
}

export default Component;
