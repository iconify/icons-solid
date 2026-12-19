import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/a/a7c_2obdl.css';
import '../../css/c/ckeekcbdk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="a7c_2obdl"/><path class="ckeekcbdk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bootstrap"} {...others} />);
}

export default Component;
