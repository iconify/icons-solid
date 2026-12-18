import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kmymdibie.css';
import '../../css/i/inqtsh0ab.css';
import '../../css/l/lu09xt61a.css';
import '../../css/b/bry46ccna.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="kmymdibie"/><path class="inqtsh0ab"/><circle class="lu09xt61a"/><path class="bry46ccna"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-dancing"} {...others} />);
}

export default Component;
