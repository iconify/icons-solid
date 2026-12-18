import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/osw5dkuqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="osw5dkuqd"/><line x1="15.5" x2="15.5" y1="7" y2="17"/><line x1="3" x2="8.5" y1="12" y2="12"/><line x1="15.5" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:diode"} {...others} />);
}

export default Component;
