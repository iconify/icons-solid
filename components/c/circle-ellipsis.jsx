import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/x/x4y9qpbyu.css';
import '../../css/b/bil43lv7z.css';
import '../../css/y/yjc5ddcwe.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="x4y9qpbyu"/><path class="bil43lv7z"/><path class="yjc5ddcwe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:circle-ellipsis"} {...others} />);
}

export default Component;
