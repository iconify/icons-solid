import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/w/wtjz-d_yy.css';
import '../../css/n/nv1u3oyjh.css';
import '../../css/v/vmwa-wh0i.css';
import '../../css/m/mog903bhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="wtjz-d_yy"/><path class="nv1u3oyjh"/><path class="vmwa-wh0i"/><path class="mog903bhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:windows-bold"} {...others} />);
}

export default Component;
