import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/af3lk0bkv.css';
import '../../css/q/q0jc8obxd.css';
import '../../css/y/ypbxosbte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="af3lk0bkv"/><circle class="q0jc8obxd"/><path class="ypbxosbte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cart-dollar"} {...others} />);
}

export default Component;
