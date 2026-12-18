import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwbb9uzld.css';
import '../../css/a/azpvbcbbw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lwbb9uzld"/><line x1="8.75" x2="3.5" y1="7.25" y2="12.5"/><circle class="azpvbcbbw"/><line x1="16.5" x2="16.5" y1="14.75" y2="18.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coin-mining"} {...others} />);
}

export default Component;
