import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sbqvu6uji.css';
import '../../css/c/cypi79q4s.css';
import '../../css/e/egc5ggb0k.css';
import '../../css/r/ri_6pybxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sbqvu6uji"/><line x1="4.5" x2="19.5" y1="21" y2="21"/><circle class="cypi79q4s"/><path class="egc5ggb0k"/><line x1="12" x2="12" y1="12.25" y2="16"/><circle class="ri_6pybxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pendulum-clock"} {...others} />);
}

export default Component;
