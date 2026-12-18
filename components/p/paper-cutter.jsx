import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghpnb5bbk.css';
import '../../css/w/wzttx6b3i.css';
import '../../css/q/ql3ovbcxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ghpnb5bbk"/><circle class="wzttx6b3i"/><line x1="17.07" x2="6.93" y1="13.74" y2="6.51"/><circle class="ql3ovbcxp"/><line x1="6.5" x2="6.5" y1="16.5" y2="18"/><line x1="9.5" x2="9.5" y1="16.5" y2="18"/><line x1="12.5" x2="12.5" y1="16.5" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paper-cutter"} {...others} />);
}

export default Component;
