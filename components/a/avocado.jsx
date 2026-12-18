import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/irdulnd0z.css';
import '../../css/l/l7x8e9b8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="irdulnd0z"/><circle class="l7x8e9b8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:avocado"} {...others} />);
}

export default Component;
