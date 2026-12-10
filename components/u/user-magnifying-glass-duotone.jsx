import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x507mczyr.css';
import '../../css/d/dn6iuhb9v.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="x507mczyr"/><path class="dn6iuhb9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:user-magnifying-glass-duotone"} {...others} />);
}

export default Component;
