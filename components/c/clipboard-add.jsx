import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kki-j1gzc.css';
import '../../css/y/y_qjztbhs.css';
import '../../css/u/u9ltt-fsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kki-j1gzc"/><path class="y_qjztbhs"/><path class="u9ltt-fsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-add"} {...others} />);
}

export default Component;
