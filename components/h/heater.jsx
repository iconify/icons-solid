import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bw4kxdkcx.css';
import '../../css/n/ng13mcbre.css';
import '../../css/m/mcxk1tb_z.css';
import '../../css/y/y9q-k5v2s.css';
import '../../css/i/i-gwbba5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bw4kxdkcx"/><path class="ng13mcbre"/><path class="mcxk1tb_z"/><path class="y9q-k5v2s"/><path class="i-gwbba5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:heater"} {...others} />);
}

export default Component;
