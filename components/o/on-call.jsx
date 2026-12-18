import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgi6rxzak.css';
import '../../css/c/crc1j1oau.css';
import '../../css/g/guimd9b-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hgi6rxzak"/><circle class="crc1j1oau"/><path class="guimd9b-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:on-call"} {...others} />);
}

export default Component;
