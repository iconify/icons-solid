import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nh234736g"/><line x1="10.25" x2="10.25" y1="8.5" y2="15.5"/><line x1="13.75" x2="13.75" y1="8.5" y2="15.5"/><line x1="8.5" x2="15.5" y1="10.25" y2="10.25"/><line x1="8.5" x2="15.5" y1="13.75" y2="13.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:page-number"} {...others} />);
}

export default Component;
