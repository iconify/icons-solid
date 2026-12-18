import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mih65faod.css';
import '../../css/w/wm97--b9y.css';
import '../../css/u/uecz7bb5f.css';
import '../../css/f/fm6rij25n.css';
import '../../css/k/kq4xj8n1x.css';
import '../../css/v/v-z98ibqz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mih65faod"/><path class="wm97--b9y"/><circle class="uecz7bb5f"/><circle class="fm6rij25n"/><circle class="kq4xj8n1x"/><circle class="v-z98ibqz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:brake-disc"} {...others} />);
}

export default Component;
