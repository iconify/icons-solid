import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/blynrkbcr.css';
import '../../css/w/wdz0exblv.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="blynrkbcr"/><path class="wdz0exblv"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-twotone"} {...others} />);
}

export default Component;
