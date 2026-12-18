import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dnedp4djh.css';
import '../../css/q/qdubnib1g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dnedp4djh"/><line x1="14.25" x2="15" y1="11" y2="14"/><line x1="12.5" x2="7" y1="9.25" y2="9.25"/><path class="qdubnib1g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pressure-washer"} {...others} />);
}

export default Component;
