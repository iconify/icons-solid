import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5w5_wh3n.css';
import '../../css/o/okv0tuhub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i5w5_wh3n"/><path class="okv0tuhub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-exit"} {...others} />);
}

export default Component;
