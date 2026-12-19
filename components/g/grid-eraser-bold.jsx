import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m77aelbhb.css';
import '../../css/s/sir7ogzve.css';
import '../../css/u/utca0cbhd.css';
import '../../css/n/n5vtgp4pl.css';
import '../../css/n/ns67b-yee.css';
import '../../css/j/j83ijhbnz.css';
import '../../css/z/zvk7iqiiy.css';
import '../../css/r/r00zfndzl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="m77aelbhb"/><path class="sir7ogzve"/><path class="utca0cbhd"/><path class="n5vtgp4pl"/><path class="ns67b-yee"/><path class="j83ijhbnz"/><path class="zvk7iqiiy"/><path class="r00zfndzl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-eraser-bold"} {...others} />);
}

export default Component;
