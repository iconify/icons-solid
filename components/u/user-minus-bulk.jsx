import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xmlttj-tt.css';
import '../../css/v/vq0lvabrm.css';
import '../../css/z/z09_jkr6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xmlttj-tt"/><path class="vq0lvabrm"/><path class="z09_jkr6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-minus-bulk"} {...others} />);
}

export default Component;
