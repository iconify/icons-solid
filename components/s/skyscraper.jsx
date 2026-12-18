import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/co6hiebrs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="co6hiebrs"/><line x1="12" x2="12" y1="2.75" y2="6"/><line x1="10" x2="10" y1="11" y2="18"/><line x1="14" x2="14" y1="11" y2="18"/><line x1="4" x2="20" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skyscraper"} {...others} />);
}

export default Component;
