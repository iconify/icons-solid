import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eylbr3_9t.css';
import '../../css/t/tldtqlb3m.css';
import '../../css/b/b41jutbsi.css';
import '../../css/k/k4j9-ccbl.css';
import '../../css/z/zugrvnb7t.css';
import '../../css/n/n5-apabry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="eylbr3_9t"/><path class="tldtqlb3m"/><path class="b41jutbsi"/><path class="k4j9-ccbl"/><path class="zugrvnb7t"/><path class="eylbr3_9t"/><path class="n5-apabry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:piano-duotone"} {...others} />);
}

export default Component;
