import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kg8j9c6pb.css';
import '../../css/n/n8dkjrb3f.css';
import '../../css/s/s_07isbrg.css';
import '../../css/k/kqlz0_bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kg8j9c6pb"/><path class="n8dkjrb3f"/><circle class="s_07isbrg"/><path class="kqlz0_bxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:leopard"} {...others} />);
}

export default Component;
