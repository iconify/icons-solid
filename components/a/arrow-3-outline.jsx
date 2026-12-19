import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cqxmw7btw.css';
import '../../css/d/dg-7kv3yi.css';
import '../../css/m/m0g-zbbph.css';
import '../../css/k/k49n1bboz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cqxmw7btw"/><path class="dg-7kv3yi"/><path class="m0g-zbbph"/><path class="k49n1bboz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-3-outline"} {...others} />);
}

export default Component;
