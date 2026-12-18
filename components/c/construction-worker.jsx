import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lo371bc4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lo371bc4w"/><line x1="4.5" x2="19.5" y1="8" y2="8"/><line x1="12" x2="12" y1="3" y2="5.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:construction-worker"} {...others} />);
}

export default Component;
