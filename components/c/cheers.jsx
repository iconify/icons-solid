import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pjdyi5vmr.css';
import '../../css/z/zbd2jdbgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pjdyi5vmr"/><path class="zbd2jdbgl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cheers"} {...others} />);
}

export default Component;
