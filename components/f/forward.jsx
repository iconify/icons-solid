import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbggzhb4x.css';
import '../../css/e/ehzx9wa6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vbggzhb4x"/><path class="ehzx9wa6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward"} {...others} />);
}

export default Component;
