import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kk83wvqkz.css';
import '../../css/e/epchezgor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="kk83wvqkz"/><path class="epchezgor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smartphone-charging"} {...others} />);
}

export default Component;
