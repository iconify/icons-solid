import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k0ftbfbgw.css';
import '../../css/q/qpkf638yy.css';
import '../../css/e/enz4w8b2j.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="k0ftbfbgw"/><path class="qpkf638yy"/><path class="enz4w8b2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:candy"} {...others} />);
}

export default Component;
