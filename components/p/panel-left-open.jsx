import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/orbbuzcvb.css';
import '../../css/f/frrtr991t.css';
import '../../css/v/vioxh0bbj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="orbbuzcvb"/><path class="frrtr991t"/><path class="vioxh0bbj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:panel-left-open"} {...others} />);
}

export default Component;
