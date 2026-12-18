import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cjt4judfd.css';
import '../../css/d/dr5t4kbpi.css';
import '../../css/e/es8-dcbnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="cjt4judfd"/><path class="dr5t4kbpi"/><path class="es8-dcbnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:printer"} {...others} />);
}

export default Component;
