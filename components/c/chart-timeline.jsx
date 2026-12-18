import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t2wed9bqo.css';
import '../../css/f/fdckg7q0o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t2wed9bqo"/><line x1="9" x2="9" y1="13" y2="18.5"/><line x1="15" x2="15" y1="13" y2="18.5"/><path class="fdckg7q0o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-timeline"} {...others} />);
}

export default Component;
