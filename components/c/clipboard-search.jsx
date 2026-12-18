import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kki-j1gzc.css';
import '../../css/o/o61uq23jp.css';
import '../../css/z/zd9g_rzxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kki-j1gzc"/><path class="o61uq23jp"/><path class="zd9g_rzxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-search"} {...others} />);
}

export default Component;
