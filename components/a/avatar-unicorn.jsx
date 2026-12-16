import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/ohy0ebbjs.css';
import '../../css/r/rz2pl-zmt.css';
import '../../css/z/z4qt_gbfp.css';
import '../../css/c/chr5ap0qs.css';
import '../../css/z/zz-q6xjai.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="ohy0ebbjs wm-shadow"/><path class="rz2pl-zmt wm-shadow"/><path class="z4qt_gbfp"/><path class="chr5ap0qs"/><path class="zz-q6xjai"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-unicorn"} {...others} />);
}

export default Component;
