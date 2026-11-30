import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gyi3ssbgr.css';
import '../../css/r/r8gftkfhp.css';
import '../../css/g/gb-cv-d2p.css';
import '../../css/x/xvlthy2sr.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="gyi3ssbgr"/><path transform="translate(-.664 -.664)scale(1.083)" class="r8gftkfhp"/><path transform="translate(-.664 -.664)scale(1.083)" class="gb-cv-d2p"/><path transform="translate(-.664 -.664)scale(1.083)" class="xvlthy2sr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:printer-3d"} {...others} />);
}

export default Component;
