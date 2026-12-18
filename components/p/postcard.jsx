import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_rtk9lli.css';
import '../../css/g/gi0abpwjk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r_rtk9lli"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="5" x2="9.5" y1="9" y2="9"/><line x1="5" x2="9.5" y1="12" y2="12"/><line x1="5" x2="8" y1="15" y2="15"/><rect class="gi0abpwjk"/><line x1="14.75" x2="19" y1="14.25" y2="14.25"/><line x1="14.75" x2="19" y1="16.75" y2="16.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:postcard"} {...others} />);
}

export default Component;
