import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xqk--fbfr.css';
import '../../css/a/adywpbr1z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xqk--fbfr"/><circle class="adywpbr1z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stethoscope"} {...others} />);
}

export default Component;
