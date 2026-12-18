import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eh7x5yb4x.css';
import '../../css/z/z62j22boa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eh7x5yb4x"/><path class="z62j22boa"/><line x1="12" x2="12" y1="17" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:heart-hands"} {...others} />);
}

export default Component;
