import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qhk1cm07n.css';
import '../../css/c/c9pm81yqt.css';
import '../../css/i/iqyg39xur.css';
import '../../css/z/zoguyys-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qhk1cm07n"/><rect class="c9pm81yqt"/><rect class="iqyg39xur"/><rect class="zoguyys-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:pallet"} {...others} />);
}

export default Component;
