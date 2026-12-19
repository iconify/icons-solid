import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ezndfvp5n.css';
import '../../css/m/mbo573e-e.css';
import '../../css/t/ttqqrudfk.css';
import '../../css/v/v0-jwtvvp.css';
import '../../css/b/b9jgcpe9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ezndfvp5n"/><path class="mbo573e-e"/><path class="ttqqrudfk"/><path class="v0-jwtvvp"/><path class="b9jgcpe9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-export-outline"} {...others} />);
}

export default Component;
