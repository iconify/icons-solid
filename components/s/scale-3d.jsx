import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qbvdrbc_g.css';
import '../../css/z/z43yhmbnd.css';
import '../../css/e/ecpxt3brk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qbvdrbc_g"/><path class="z43yhmbnd"/><path class="ecpxt3brk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:scale-3d"} {...others} />);
}

export default Component;
