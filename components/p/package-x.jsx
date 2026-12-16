import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x4ih0qmms.css';
import '../../css/e/esqvl7b6y.css';
import '../../css/u/uh50tlbfd.css';
import '../../css/a/apotsxcid.css';
import '../../css/b/bppx5va-e.css';
import '../../css/s/sgj8bbbhh.css';
import '../../css/c/c5gcyrotm.css';
import '../../css/n/nfdc97bkf.css';
import '../../css/v/v8c12zc3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="x4ih0qmms"/><path class="esqvl7b6y"/><path class="uh50tlbfd wm-shine"/><path class="apotsxcid wm-k"/><path class="bppx5va-e wm-a"/><path class="sgj8bbbhh wm-s"/><path class="c5gcyrotm"/><path class="nfdc97bkf"/><path class="v8c12zc3y wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:package-x"} {...others} />);
}

export default Component;
