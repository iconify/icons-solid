import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fdjv_vamf.css';
import '../../css/p/ps0caxzmi.css';
import '../../css/c/cjvzj2bzv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fdjv_vamf"/><path class="ps0caxzmi"/><path class="cjvzj2bzv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:warehouse"} {...others} />);
}

export default Component;
