import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i30n-83vm.css';
import '../../css/m/m9gyyx7vr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i30n-83vm"/><path class="m9gyyx7vr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-2-2"} {...others} />);
}

export default Component;
