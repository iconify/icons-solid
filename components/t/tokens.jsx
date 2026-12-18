import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ncl-tcckk.css';
import '../../css/s/sal06itsk.css';
import '../../css/u/u6a2rvbov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ncl-tcckk"/><path class="sal06itsk"/><path class="u6a2rvbov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tokens"} {...others} />);
}

export default Component;
