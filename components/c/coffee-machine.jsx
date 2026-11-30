import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6f99ibcl.css';
import '../../css/y/yo90l2bgu.css';
import '../../css/n/n5nfi2v9e.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="p6f99ibcl"/><path transform="translate(-.664 -.664)scale(1.083)" class="yo90l2bgu"/><path transform="translate(-.664 -.664)scale(1.083)" class="n5nfi2v9e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:coffee-machine"} {...others} />);
}

export default Component;
