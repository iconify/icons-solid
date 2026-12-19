import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d92w-ibdj.css';
import '../../css/a/ah0nmab7m.css';
import '../../css/q/qdgl8ab8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d92w-ibdj"/><path class="ah0nmab7m"/><path class="qdgl8ab8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bootstrap-bold"} {...others} />);
}

export default Component;
