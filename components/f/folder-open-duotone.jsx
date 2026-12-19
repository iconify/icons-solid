import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qcm4ixbbs.css';
import '../../css/l/ljcus8dzw.css';
import '../../css/b/bluax5m0d.css';
import '../../css/l/lzps01bxk.css';
import '../../css/y/y_y0j149x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qcm4ixbbs"/><path class="ljcus8dzw"/></g><path class="bluax5m0d"/><path class="lzps01bxk"/><path class="y_y0j149x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-open-duotone"} {...others} />);
}

export default Component;
