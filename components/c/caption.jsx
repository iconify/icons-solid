import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/db1spzbid.css';
import '../../css/p/pm4y4gyfi.css';
import '../../css/b/bo5dmyqyb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="db1spzbid"/><path class="pm4y4gyfi"/><circle class="bo5dmyqyb"/><line x1="5" x2="19" y1="17.5" y2="17.5"/><line x1="8" x2="16" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:caption"} {...others} />);
}

export default Component;
