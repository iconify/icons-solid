import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/v/vsf3-37cx.css';
import '../../css/c/cofqi8b4z.css';
import '../../css/p/pp5zg7b4a.css';
import '../../css/b/b9ei8ubnf.css';
import '../../css/t/tn6zisqjo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="vsf3-37cx"/><path class="cofqi8b4z"/><path class="pp5zg7b4a"/><path class="b9ei8ubnf"/><path class="tn6zisqjo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-equal-twotone"} {...others} />);
}

export default Component;
