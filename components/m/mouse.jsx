import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fv8koeg2d.css';
import '../../css/m/m99-2_boa.css';
import '../../css/k/k-kwsetci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fv8koeg2d"/><path class="m99-2_boa"/><path class="k-kwsetci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mouse"} {...others} />);
}

export default Component;
