import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/ps7ctfa8o.css';
import '../../css/p/pv165b9hq.css';
import '../../css/c/cuw9265cp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ps7ctfa8o"/><path class="pv165b9hq"/><path class="cuw9265cp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-symlink"} {...others} />);
}

export default Component;
