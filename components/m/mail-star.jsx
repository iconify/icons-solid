import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vcbykshbt.css';
import '../../css/f/f_kxisbsf.css';
import '../../css/l/l21m9hbui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="vcbykshbt"/><path class="f_kxisbsf"/><path class="l21m9hbui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mail-star"} {...others} />);
}

export default Component;
