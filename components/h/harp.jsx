import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xobn6dpcp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xobn6dpcp"/><line x1="8.75" x2="8.75" y1="3.16" y2="19.82"/><line x1="12" x2="12" y1="6.08" y2="15.42"/><line x1="15.25" x2="15.25" y1="6.73" y2="11.01"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:harp"} {...others} />);
}

export default Component;
