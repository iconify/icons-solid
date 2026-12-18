import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdwp8xbjw.css';
import '../../css/m/mo3v2ouyp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdwp8xbjw"/><path class="mo3v2ouyp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inbox-check"} {...others} />);
}

export default Component;
