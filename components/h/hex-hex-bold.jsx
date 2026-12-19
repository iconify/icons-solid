import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d850n818n.css';
import '../../css/w/wx0k34f-c.css';
import '../../css/g/gedllwbxh.css';
import '../../css/f/f487zeb7o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d850n818n"/><path class="wx0k34f-c"/><path class="gedllwbxh"/><path class="f487zeb7o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hex-hex-bold"} {...others} />);
}

export default Component;
