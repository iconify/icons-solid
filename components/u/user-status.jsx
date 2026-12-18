import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqg1kb5nj.css';
import '../../css/q/qmdat7cxz.css';
import '../../css/t/tjdodkbgk.css';
import '../../css/b/b2vzpybzx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aqg1kb5nj"/><circle class="qmdat7cxz"/><path class="tjdodkbgk"/><circle class="b2vzpybzx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-status"} {...others} />);
}

export default Component;
