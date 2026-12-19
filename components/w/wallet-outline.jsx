import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ni5y33lsp.css';
import '../../css/a/a7-xnbbew.css';
import '../../css/l/l7gfy4baa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ni5y33lsp"/><path class="a7-xnbbew"/><path class="l7gfy4baa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-outline"} {...others} />);
}

export default Component;
