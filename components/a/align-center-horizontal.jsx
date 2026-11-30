import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/weddopsmh.css';
import '../../css/b/b68le2bdp.css';
import '../../css/d/dq0_p1vgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="weddopsmh"/><path class="b68le2bdp"/><path class="dq0_p1vgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-center-horizontal"} {...others} />);
}

export default Component;
