import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/njf8knbuj.css';
import '../../css/y/y3gfeyc1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="njf8knbuj"/><line x1="8.5" x2="8.5" y1="15" y2="19.5"/><line x1="5.5" x2="11.5" y1="19.5" y2="19.5"/><rect class="y3gfeyc1m"/><line x1="17" x2="19" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:responsive"} {...others} />);
}

export default Component;
