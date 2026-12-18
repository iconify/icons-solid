import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f7ptb2bpo.css';
import '../../css/f/f5rqupb7l.css';
import '../../css/u/ud6lkebdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f7ptb2bpo"/><path class="f5rqupb7l"/><line x1="6.73" x2="10.27" y1="11.25" y2="11.25"/><path class="ud6lkebdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:advertisement"} {...others} />);
}

export default Component;
