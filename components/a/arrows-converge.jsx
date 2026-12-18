import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k80-8wbrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="13" y1="5" y2="11"/><line x1="3.5" x2="13" y1="12" y2="12"/><line x1="3.5" x2="13" y1="19" y2="13"/><circle class="k80-8wbrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-converge"} {...others} />);
}

export default Component;
