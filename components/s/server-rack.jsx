import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sfy_glrvg.css';
import '../../css/j/jgd8ihazp.css';
import '../../css/l/lnmbjebjp.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/c/cjvzj2bzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sfy_glrvg"/><path class="jgd8ihazp"/><path class="lnmbjebjp"/><path class="m-v7cz7kd"/><path class="cjvzj2bzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:server-rack"} {...others} />);
}

export default Component;
