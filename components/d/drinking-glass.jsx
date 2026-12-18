import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z810jii1o.css';
import '../../css/y/y5gd7417y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z810jii1o"/><line x1="6.5" x2="17.5" y1="11.5" y2="11.5"/><path class="y5gd7417y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:drinking-glass"} {...others} />);
}

export default Component;
