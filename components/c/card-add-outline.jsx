import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vbh6a6byw.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/h/h5aji5brw.css';
import '../../css/x/xng6bltei.css';
import '../../css/m/mx4t8y9nj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vbh6a6byw"/><path class="y8koknbkr"/><path class="is8r5ibtx"/><path class="h5aji5brw"/><path class="xng6bltei"/><path class="mx4t8y9nj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-add-outline"} {...others} />);
}

export default Component;
