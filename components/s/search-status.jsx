import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/a/afhjqfces.css';
import '../../css/n/nia64bbvq.css';
import '../../css/h/hewjrdbvy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iaras6but"/><path class="afhjqfces"/><path class="nia64bbvq"/><path class="hewjrdbvy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-status"} {...others} />);
}

export default Component;
