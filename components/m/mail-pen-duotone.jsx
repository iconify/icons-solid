import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/th848ig-a.css';
import '../../css/a/a_uofzdcb.css';
import '../../css/z/zxdowibgx.css';
import '../../css/p/pbpibubwm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="th848ig-a"/><path class="a_uofzdcb"/><path class="a_uofzdcb"/><path class="zxdowibgx"/><path class="pbpibubwm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-pen-duotone"} {...others} />);
}

export default Component;
