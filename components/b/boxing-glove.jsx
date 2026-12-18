import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o6e780ggi.css';
import '../../css/i/iev1-dbby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o6e780ggi"/><path class="iev1-dbby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:boxing-glove"} {...others} />);
}

export default Component;
