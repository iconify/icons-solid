import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x8g7lhk7z.css';
import '../../css/p/pv165b9hq.css';
import '../../css/g/gd8a1ibfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x8g7lhk7z"/><path class="pv165b9hq"/><path class="gd8a1ibfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-symlink"} {...others} />);
}

export default Component;
