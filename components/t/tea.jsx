import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/ve3frms4p.css';
import '../../css/d/dud2yt8aa.css';
import '../../css/w/wds4duy3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ve3frms4p"/><path class="dud2yt8aa"/><line x1="3" x2="18" y1="20.75" y2="20.75"/><line x1="10.5" x2="10.5" y1="9" y2="6.25"/><rect class="wds4duy3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tea"} {...others} />);
}

export default Component;
