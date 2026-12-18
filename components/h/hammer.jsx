import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/anes74b4o.css';
import '../../css/s/s28lbl6bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="anes74b4o"/><path class="s28lbl6bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hammer"} {...others} />);
}

export default Component;
