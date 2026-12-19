import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skx4flz2k.css';
import '../../css/f/ftixgmbba.css';
import '../../css/p/p4ax_9bjn.css';
import '../../css/u/ug-46tbyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="skx4flz2k"/><rect class="ftixgmbba"/><rect class="p4ax_9bjn"/><circle class="ug-46tbyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:support"} {...others} />);
}

export default Component;
