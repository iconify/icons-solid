import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xtvlefbra.css';
import '../../css/q/qi19k-lna.css';
import '../../css/t/tu8nkubje.css';
import '../../css/t/t5ntu16pc.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="xtvlefbra"/><path class="qi19k-lna"/><path class="tu8nkubje"/><path class="t5ntu16pc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:lr-4x3"} {...others} />);
}

export default Component;
