import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qxtyzpbqh.css';
import '../../css/j/jjecdehkd.css';
import '../../css/r/rg526_beb.css';
import '../../css/x/xewmgdc6j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qxtyzpbqh"/><path class="jjecdehkd"/><path class="rg526_beb"/><path class="xewmgdc6j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:feather"} {...others} />);
}

export default Component;
