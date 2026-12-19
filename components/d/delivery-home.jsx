import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtrmkew-b.css';
import '../../css/h/h601ctxlm.css';
import '../../css/z/zg56rbboq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jtrmkew-b"/><rect class="h601ctxlm"/><path class="zg56rbboq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:delivery-home"} {...others} />);
}

export default Component;
