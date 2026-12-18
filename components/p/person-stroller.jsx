import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umppynojg.css';
import '../../css/n/n-y40_bbn.css';
import '../../css/y/ytvbxoang.css';
import '../../css/a/am8e8h88o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="umppynojg"/><path class="n-y40_bbn"/><circle class="ytvbxoang"/><circle class="am8e8h88o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-stroller"} {...others} />);
}

export default Component;
