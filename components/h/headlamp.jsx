import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfxjj9z9s.css';
import '../../css/p/peiq2hfxm.css';
import '../../css/z/zl79smbzz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xfxjj9z9s"/><circle class="peiq2hfxm"/><path class="zl79smbzz"/><line x1="12" x2="12" y1="2.75" y2="5"/><line x1="7" x2="8.25" y1="3.75" y2="5.5"/><line x1="17" x2="15.75" y1="3.75" y2="5.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:headlamp"} {...others} />);
}

export default Component;
