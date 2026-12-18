import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7f82tvmd.css';
import '../../css/k/kkbjp66xy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k7f82tvmd"/><line x1="12" x2="12" y1="6" y2="18"/><path class="kkbjp66xy"/><line x1="10" x2="14" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-cursor"} {...others} />);
}

export default Component;
