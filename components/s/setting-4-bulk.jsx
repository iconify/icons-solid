import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k26tgjbpw.css';
import '../../css/g/gz0f_rbza.css';
import '../../css/p/pqenwxjqz.css';
import '../../css/j/je97d7boi.css';
import '../../css/v/vpyxslbeq.css';
import '../../css/w/wfwrzc-io.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k26tgjbpw"/><path class="gz0f_rbza"/><path class="pqenwxjqz"/><path class="je97d7boi"/><path class="vpyxslbeq"/><path class="wfwrzc-io"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-4-bulk"} {...others} />);
}

export default Component;
