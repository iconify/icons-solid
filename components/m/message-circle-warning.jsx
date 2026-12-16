import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/y/yactdt24m.css';
import '../../css/l/l-cdzqbvw.css';
import '../../css/c/csckwobll.css';
import '../../css/n/nvcu81sfi.css';
import '../../css/v/v41g-qw3y.css';
import '../../css/b/b-rtv5n9x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGDgqDdcJK" x1="9" x2="15" y1="1.51" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVGDgqDdcJK)" class="yactdt24m"/><path class="l-cdzqbvw wm-shine"/><path class="csckwobll wm-shine"/><path class="nvcu81sfi wm-shine"/><path class="v41g-qw3y wm-shine"/><path class="b-rtv5n9x wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-utsav:message-circle-warning"} {...others} />);
}

export default Component;
