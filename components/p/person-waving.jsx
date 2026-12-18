import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/o/o6fygst3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kmymdibie"/><path class="o6fygst3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-waving"} {...others} />);
}

export default Component;
