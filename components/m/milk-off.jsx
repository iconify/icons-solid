import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcg579bnl.css';
import '../../css/s/sf_wg5b9a.css';
import '../../css/h/ht__sqe9n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wcg579bnl"/><rect class="sf_wg5b9a"/><path class="ht__sqe9n"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:milk-off"} {...others} />);
}

export default Component;
