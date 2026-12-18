import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p8ax-vapv.css';
import '../../css/g/gv72q41jc.css';
import '../../css/v/vr0qxbbvf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p8ax-vapv"/><circle class="gv72q41jc"/><path class="vr0qxbbvf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:red-eye"} {...others} />);
}

export default Component;
