import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbf9nq7ao.css';
import '../../css/e/eg6hjpd5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bbf9nq7ao"/><line x1="10.5" x2="13.5" y1="20" y2="20"/><path class="eg6hjpd5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:brainstorm"} {...others} />);
}

export default Component;
