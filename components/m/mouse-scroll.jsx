import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v1g62jxfc.css';
import '../../css/v/v3rcyac4s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v1g62jxfc"/><line x1="8" x2="8" y1="7.5" y2="10"/><line x1="18.5" x2="18.5" y1="5.5" y2="18.5"/><path class="v3rcyac4s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mouse-scroll"} {...others} />);
}

export default Component;
