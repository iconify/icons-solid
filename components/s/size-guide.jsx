import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lgxd-lbdb.css';
import '../../css/b/bbq-2zb3p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lgxd-lbdb"/><line x1="8.75" x2="15.25" y1="14" y2="14"/><path class="bbq-2zb3p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:size-guide"} {...others} />);
}

export default Component;
