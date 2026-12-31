import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/ziy85ibfo.css';
import '../../css/f/fyu7ggbzm.css';
import '../../css/q/qt28lgb3f.css';
import '../../css/j/jek48ub4z.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGkxIwFdZd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ziy85ibfo"/></mask></defs><g mask="url(#SVGkxIwFdZd)"><path class="fyu7ggbzm"/></g><g mask="url(#SVGkxIwFdZd)"><path class="qt28lgb3f"/></g><path class="jek48ub4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:eye-off"} {...others} />);
}

export default Component;
