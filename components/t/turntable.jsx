import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/s/st3vrhyzs.css';
import '../../css/v/v_3ws5bim.css';
import '../../css/o/onszgxv9d.css';
import '../../css/f/ffgjhngps.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="st3vrhyzs"/><path class="v_3ws5bim"/><path class="onszgxv9d"/><path class="ffgjhngps"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:turntable"} {...others} />);
}

export default Component;
