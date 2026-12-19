import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pm8y_ob7m.css';
import '../../css/l/l6pyfx4-o.css';
import '../../css/z/z6dpbvier.css';
import '../../css/z/zcn-u2bvi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pm8y_ob7m"/><path class="l6pyfx4-o"/><path class="z6dpbvier"/><path class="zcn-u2bvi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-twotone"} {...others} />);
}

export default Component;
