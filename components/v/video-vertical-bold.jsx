import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/ls1zpbbgv.css';
import '../../css/z/zay0ojb6s.css';
import '../../css/k/k2fnn2qgx.css';
import '../../css/n/nrimkro4y.css';
import '../../css/m/m2lktlwfb.css';
import '../../css/p/pwtt1bqja.css';
import '../../css/y/y9pn4cc-o.css';
import '../../css/l/lh0ubytne.css';
import '../../css/i/ikxkpxban.css';
import '../../css/c/c-lf1mbif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ls1zpbbgv"/><path class="zay0ojb6s"/><path class="k2fnn2qgx"/><path class="nrimkro4y"/><path class="m2lktlwfb"/><path class="pwtt1bqja"/><path class="y9pn4cc-o"/><path class="lh0ubytne"/><path class="ikxkpxban"/><path class="c-lf1mbif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-vertical-bold"} {...others} />);
}

export default Component;
