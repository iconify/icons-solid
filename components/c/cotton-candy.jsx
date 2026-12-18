import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vssq2fg7v.css';
import '../../css/x/xiuoxwufk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vssq2fg7v"/><line x1="12" x2="12" y1="16" y2="21.25"/><path class="xiuoxwufk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cotton-candy"} {...others} />);
}

export default Component;
