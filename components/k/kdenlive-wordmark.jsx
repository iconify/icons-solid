import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jj7j3cbpd.css';
import '../../css/e/eeqnzw1ma.css';
import '../../css/r/rzc8k_bso.css';
import '../../css/z/zndekxj-p.css';
import '../../css/l/lcszl8dvm.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="jj7j3cbpd"/><path class="eeqnzw1ma"/><path class="rzc8k_bso"/><path class="zndekxj-p"/><path class="lcszl8dvm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:kdenlive-wordmark"} {...others} />);
}

export default Component;
