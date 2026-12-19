import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/to0eggbtd.css';
import '../../css/b/ba661bblb.css';
import '../../css/a/ap4_ec37m.css';
import '../../css/v/vgk6ozwml.css';
import '../../css/e/emfdt7hum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="to0eggbtd"/><path class="ba661bblb"/><path class="ap4_ec37m"/><path class="vgk6ozwml"/><path class="emfdt7hum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blur-bold"} {...others} />);
}

export default Component;
