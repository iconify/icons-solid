import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/km10ztgen.css';
import '../../css/k/kg23zcb7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="km10ztgen"/><path class="kg23zcb7x"/><line x1="9.25" x2="11.25" y1="12.75" y2="14.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:track-changes"} {...others} />);
}

export default Component;
