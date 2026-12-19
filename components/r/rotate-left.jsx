import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yw_uihx2g.css';
import '../../css/z/z14i86b7b.css';
import '../../css/l/l6unsxbdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yw_uihx2g"/><path class="z14i86b7b"/><path class="l6unsxbdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-left"} {...others} />);
}

export default Component;
