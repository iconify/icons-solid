import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w91sorjtc.css';
import '../../css/k/k18m3dbjh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="w91sorjtc"/><path class="k18m3dbjh"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sit-up"} {...others} />);
}

export default Component;
