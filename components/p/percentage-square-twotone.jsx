import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4giy5bta.css';
import '../../css/z/z873o-b7p.css';
import '../../css/t/tw6l9vvte.css';
import '../../css/t/t_gfz89gj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m4giy5bta"/><path class="z873o-b7p"/><path class="tw6l9vvte"/><path class="t_gfz89gj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-square-twotone"} {...others} />);
}

export default Component;
