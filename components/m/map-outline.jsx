import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aq4sfvnkg.css';
import '../../css/a/ab9-lcb2y.css';
import '../../css/z/z_skehbdo.css';
import '../../css/g/gl6gjmbak.css';
import '../../css/f/f1gzg7bni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aq4sfvnkg"/><path class="ab9-lcb2y"/><path class="z_skehbdo"/><path class="gl6gjmbak"/><path class="f1gzg7bni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:map-outline"} {...others} />);
}

export default Component;
