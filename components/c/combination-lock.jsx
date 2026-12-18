import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ungr4bcoz.css';
import '../../css/w/wlbh9acto.css';
import '../../css/d/d6-gr7bhn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ungr4bcoz"/><path class="wlbh9acto"/><circle class="d6-gr7bhn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:combination-lock"} {...others} />);
}

export default Component;
