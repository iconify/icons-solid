import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f3lpqaclw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="12" x2="12" y1="20.5" y2="19.5"/><line x1="12" x2="12" y1="15" y2="13.5"/><line x1="12" x2="12" y1="9" y2="4"/><path class="f3lpqaclw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-dashed-up"} {...others} />);
}

export default Component;
