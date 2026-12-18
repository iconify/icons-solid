import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/peh75q8cg.css';
import '../../css/l/lnmbjebjp.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/t/t4i5wyb0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="peh75q8cg"/><path class="lnmbjebjp"/><path class="m-v7cz7kd"/><path class="t4i5wyb0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:receipt"} {...others} />);
}

export default Component;
