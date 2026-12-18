import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq-upjbfn.css';
import '../../css/p/pxqqmppou.css';
import '../../css/z/zes9defrp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gq-upjbfn"/><rect class="pxqqmppou"/><rect class="zes9defrp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:layout-panel-top"} {...others} />);
}

export default Component;
