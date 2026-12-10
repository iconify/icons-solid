import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e83slycgy.css';
import '../../css/d/dxcl0tb7m.css';
import '../../css/i/iufaf7g1w.css';
import '../../css/w/wt4lb2bgs.css';
import '../../css/a/aobv25n5o.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="e83slycgy"/><path class="dxcl0tb7m"/><path class="iufaf7g1w"/><path class="wt4lb2bgs"/><path class="aobv25n5o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:no-1x1"} {...others} />);
}

export default Component;
