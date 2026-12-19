import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qal2o1d4x.css';
import '../../css/n/nm3ax4ust.css';
import '../../css/b/blr7cbc5n.css';
import '../../css/b/btql67bfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qal2o1d4x"/><path class="nm3ax4ust"/><path class="blr7cbc5n"/><path class="btql67bfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyleft-twotone"} {...others} />);
}

export default Component;
