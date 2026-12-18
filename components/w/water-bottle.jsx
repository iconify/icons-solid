import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h18ufpzwr.css';
import '../../css/e/eyuxqej-m.css';
import '../../css/u/ucbhwcc9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="h18ufpzwr"/><path class="eyuxqej-m"/><path class="ucbhwcc9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-bottle"} {...others} />);
}

export default Component;
