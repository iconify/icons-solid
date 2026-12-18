import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xlmz24b_r.css';
import '../../css/q/qr0xkeagi.css';
import '../../css/b/b5sk7cfnu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xlmz24b_r"/><circle class="qr0xkeagi"/><path class="b5sk7cfnu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pufferfish"} {...others} />);
}

export default Component;
