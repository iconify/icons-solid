import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kpp8j7b_s.css';
import '../../css/v/vnssvnhlg.css';
import '../../css/p/pdewdcium.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="kpp8j7b_s wm-k"/><path class="vnssvnhlg wm-a"/><path class="pdewdcium wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:shopping-cart-x"} {...others} />);
}

export default Component;
