import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pnwa8jb4c.css';
import '../../css/f/fgx90ws5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20" x2="14" y1="4" y2="10"/><path class="pnwa8jb4c"/><line x1="4" x2="10" y1="20" y2="14"/><path class="fgx90ws5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-collapse"} {...others} />);
}

export default Component;
