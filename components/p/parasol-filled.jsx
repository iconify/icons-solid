import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uti-txbvx.css';
import '../../css/w/wzhithb3f.css';
import '../../css/v/v_hwfsbty.css';
import '../../css/w/wj2bk6xwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uti-txbvx"/><path class="wzhithb3f"/><path class="v_hwfsbty"/><path class="wj2bk6xwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:parasol-filled"} {...others} />);
}

export default Component;
