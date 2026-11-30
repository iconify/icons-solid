import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sqphf23xz.css';
import '../../css/h/hw_sn9wmj.css';
import '../../css/u/ua-uz5bfj.css';
import '../../css/n/nk2l5qbvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sqphf23xz"/><path class="hw_sn9wmj"/><path class="ua-uz5bfj"/><path class="nk2l5qbvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bookshelf"} {...others} />);
}

export default Component;
