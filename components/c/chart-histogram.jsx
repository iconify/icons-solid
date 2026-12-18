import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bqsccxbnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bqsccxbnw"/><line x1="7" x2="7" y1="15" y2="20.5"/><line x1="10.5" x2="10.5" y1="10" y2="20.5"/><line x1="14" x2="14" y1="9" y2="20.5"/><line x1="17.5" x2="17.5" y1="14.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-histogram"} {...others} />);
}

export default Component;
