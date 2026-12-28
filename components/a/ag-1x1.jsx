import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/b/b60v-hp-d.css';
import '../../css/d/dl63crbvc.css';
import '../../css/i/i6pjl_bbb.css';
import '../../css/t/tn3e2ucwm.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="b60v-hp-d"/><path class="dl63crbvc"/><path class="i6pjl_bbb"/><path class="tn3e2ucwm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ag-1x1"} {...others} />);
}

export default Component;
