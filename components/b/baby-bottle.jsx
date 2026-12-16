import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xm_owrb5y.css';
import '../../css/y/y9quj3cmg.css';
import '../../css/y/yzwzk_xya.css';
import '../../css/a/aqld_9bpd.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xm_owrb5y"/><path class="wm-shine y9quj3cmg"/><path class="wm-k yzwzk_xya"/><path class="aqld_9bpd wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:baby-bottle"} {...others} />);
}

export default Component;
