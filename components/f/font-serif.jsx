import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lgc4ljb9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lgc4ljb9c"/><line x1="7.56" x2="16.44" y1="14" y2="14"/><line x1="3.5" x2="8" y1="19.5" y2="19.5"/><line x1="16" x2="20.5" y1="19.5" y2="19.5"/><line x1="9" x2="12" y1="3.5" y2="3.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-serif"} {...others} />);
}

export default Component;
