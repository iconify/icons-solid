import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y1eexrhsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r2mjprbqo.css';
import '../../css/a/aig9m9qwo.css';
import '../../css/u/ug7h--b1p.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary y1eexrhsi"/><g class="dt0cm9dhy primary"><path class="r2mjprbqo"/><path class="aig9m9qwo"/><path class="ug7h--b1p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:ollama-duo"} {...others} />);
}

export default Component;
