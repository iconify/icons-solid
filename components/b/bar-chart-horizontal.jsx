import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wddo69jvi.css';
import '../../css/y/yh5-mfcgr.css';
import '../../css/y/ys2oopj5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wddo69jvi"/><path class="yh5-mfcgr"/><path class="ys2oopj5k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-chart-horizontal"} {...others} />);
}

export default Component;
