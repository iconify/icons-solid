import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ufigzwndf.css';
import '../../css/m/mqggn7bmf.css';
import '../../css/l/lsuq5t2kh.css';
import '../../css/z/zej_iubhw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="ufigzwndf"/><path class="mqggn7bmf"/><path class="lsuq5t2kh"/><path class="zej_iubhw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:rectangle-ellipsis"} {...others} />);
}

export default Component;
