import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/evaijvbjj.css';
import '../../css/e/ejg_wxkov.css';
import '../../css/x/xa3jgydgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="evaijvbjj wm-s"/><path class="ejg_wxkov"/><path class="wm-a xa3jgydgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:heading-4-duo"} {...others} />);
}

export default Component;
