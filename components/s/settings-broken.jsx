import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l315rgbbc.css';
import '../../css/m/m9ozpjbcc.css';
import '../../css/o/ojr6iklsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l315rgbbc"/><path class="m9ozpjbcc"/><path class="ojr6iklsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:settings-broken"} {...others} />);
}

export default Component;
