import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eonv8y8pf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eonv8y8pf"/><line x1="3.5" x2="20.5" y1="11.5" y2="11.5"/><line x1="12" x2="12" y1="4.5" y2="7.25"/><line x1="2.75" x2="5" y1="14.5" y2="14.5"/><line x1="19" x2="21.25" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cooking-pot"} {...others} />);
}

export default Component;
