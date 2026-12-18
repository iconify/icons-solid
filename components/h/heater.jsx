import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-quo5bie.css';
import '../../css/i/ix9ot_jmv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="g-quo5bie"/><line x1="7.5" x2="7.5" y1="11.5" y2="15.5"/><line x1="12" x2="12" y1="11.5" y2="15.5"/><line x1="16.5" x2="16.5" y1="11.5" y2="15.5"/><line x1="6" x2="6" y1="18.5" y2="20.5"/><line x1="18" x2="18" y1="18.5" y2="20.5"/><path class="ix9ot_jmv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heater"} {...others} />);
}

export default Component;
