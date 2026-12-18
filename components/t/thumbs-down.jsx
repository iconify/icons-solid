import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ras55jyds.css';
import '../../css/p/p3wjr-b1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ras55jyds"/><path class="p3wjr-b1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thumbs-down"} {...others} />);
}

export default Component;
