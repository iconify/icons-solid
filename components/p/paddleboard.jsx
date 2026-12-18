import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_ia268qe.css';
import '../../css/h/hudrscbrc.css';
import '../../css/l/lv6ctubsx.css';
import '../../css/d/dw4wu9-wx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="g_ia268qe"/><path class="hudrscbrc"/><rect class="lv6ctubsx"/><line x1="14.5" x2="16.85" y1="4.5" y2="13.5"/><path class="dw4wu9-wx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paddleboard"} {...others} />);
}

export default Component;
