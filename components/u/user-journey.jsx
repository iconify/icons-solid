import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nab1g79tt.css';
import '../../css/x/xtxuaub7x.css';
import '../../css/x/x2lfwobhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="nab1g79tt"/><path class="xtxuaub7x"/><circle class="x2lfwobhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-journey"} {...others} />);
}

export default Component;
