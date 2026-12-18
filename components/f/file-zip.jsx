import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhgqfv6ky.css';
import '../../css/r/r4b-ici-w.css';
import '../../css/t/tzlecacrs.css';
import '../../css/s/s_l9p1ssg.css';
import '../../css/i/i9qokabni.css';
import '../../css/u/uzkm965cd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path transform="translate(-32 -35.5)" class="jhgqfv6ky"/><path transform="translate(-32 -35.5)" class="r4b-ici-w"/><path transform="translate(-32 -35.5)" class="tzlecacrs"/><path transform="translate(-32 -35.5)" class="s_l9p1ssg"/><path transform="translate(-32 -35.5)" class="i9qokabni"/><path transform="translate(-32 -35.5)" class="uzkm965cd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:file-zip"} {...others} />);
}

export default Component;
