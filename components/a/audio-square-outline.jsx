import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/n/n9bjy_eny.css';
import '../../css/u/ukzlveggt.css';
import '../../css/y/yu3p_4b6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="n9bjy_eny"/><path class="ukzlveggt"/><path class="yu3p_4b6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:audio-square-outline"} {...others} />);
}

export default Component;
