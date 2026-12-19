import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggjyi3byx.css';
import '../../css/o/o-ebfbcrg.css';
import '../../css/z/zazk5s-yk.css';
import '../../css/z/zg56rbboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ggjyi3byx"/><path class="o-ebfbcrg"/><rect class="zazk5s-yk"/><path class="zg56rbboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:delivery-date"} {...others} />);
}

export default Component;
