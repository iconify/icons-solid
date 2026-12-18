import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_b-v7bhy.css';
import '../../css/l/l7xcg_b_b.css';
import '../../css/b/bg-itefkk.css';
import '../../css/w/wbxegabyb.css';
import '../../css/x/xno224b9a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_b-v7bhy"/><path class="l7xcg_b_b"/><line x1="17.75" x2="21.25" y1="10" y2="6.5"/><rect class="bg-itefkk"/><circle class="wbxegabyb"/><circle class="xno224b9a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:videotape"} {...others} />);
}

export default Component;
