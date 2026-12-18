import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/trq-ufo4s.css';
import '../../css/c/crmkpqb7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="trq-ufo4s"/><path class="crmkpqb7e"/><line x1="4" x2="19.5" y1="20.25" y2="20.25"/><line x1="7.25" x2="7.25" y1="14.75" y2="20.25"/><line x1="16.5" x2="16.5" y1="10.75" y2="20.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:weight-bench"} {...others} />);
}

export default Component;
