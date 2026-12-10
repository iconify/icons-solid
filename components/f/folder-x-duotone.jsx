import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tcxiwh5fp.css';
import '../../css/s/sahnwwg9w.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="tcxiwh5fp"/><path class="sahnwwg9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:folder-x-duotone"} {...others} />);
}

export default Component;
