import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lybekl4ou.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5.75" x2="6.5" y1="18.25" y2="17.5"/><line x1="9.25" x2="10.25" y1="14.75" y2="13.75"/><line x1="13.25" x2="18" y1="10.75" y2="6"/><path class="lybekl4ou"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-dashed-up-right"} {...others} />);
}

export default Component;
