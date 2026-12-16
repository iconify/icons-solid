import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a3d6a_bxa.css';
import '../../css/t/t1cahcc0p.css';
import '../../css/c/csac9jvtl.css';
import '../../css/v/vxuqhab0r.css';
import '../../css/l/lnlcz565b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a3d6a_bxa"/><path class="t1cahcc0p wm-shine"/><path class="csac9jvtl wm-k"/><path class="vxuqhab0r wm-a"/><path class="lnlcz565b wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:screen-share-off"} {...others} />);
}

export default Component;
