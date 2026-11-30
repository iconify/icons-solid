import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rzsvqub8s.css';
import '../../css/x/x-99oacvk.css';
import '../../css/x/x-w_4nboc.css';
import '../../css/m/m8tcmndvq.css';
import '../../css/f/fkzfs6bik.css';
import '../../css/n/noctafbic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rzsvqub8s"/><path class="x-99oacvk"/><path class="x-w_4nboc"/><path class="m8tcmndvq"/><path class="fkzfs6bik"/><path class="noctafbic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip-vertical"} {...others} />);
}

export default Component;
