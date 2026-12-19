import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtv-cmxuc.css';
import '../../css/k/k14ultboe.css';
import '../../css/u/u88txmbwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jtv-cmxuc"/><path class="k14ultboe"/><path class="u88txmbwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-out-twotone"} {...others} />);
}

export default Component;
