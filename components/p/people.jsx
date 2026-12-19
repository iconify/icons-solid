import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cdm75-jwr.css';
import '../../css/n/ni69vcbga.css';
import '../../css/c/ce5pd8xay.css';
import '../../css/m/mz-sq6bxa.css';
import '../../css/u/uqm649lxn.css';
import '../../css/l/lj6s13j1x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cdm75-jwr"/><path class="ni69vcbga"/><path class="ce5pd8xay"/><path class="mz-sq6bxa"/><path class="uqm649lxn"/><path class="lj6s13j1x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:people"} {...others} />);
}

export default Component;
