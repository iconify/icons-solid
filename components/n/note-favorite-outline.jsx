import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/j/j76zg7bdp.css';
import '../../css/j/j9oze8cld.css';
import '../../css/a/ap4kvzbfp.css';
import '../../css/j/j-ruyk91d.css';
import '../../css/d/dvf0dzbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="j76zg7bdp"/><path class="j9oze8cld"/><path class="ap4kvzbfp"/><path class="j-ruyk91d"/><path class="dvf0dzbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-favorite-outline"} {...others} />);
}

export default Component;
