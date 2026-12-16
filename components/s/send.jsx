import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sy4khbbks.css';
import '../../css/l/l0fyihidx.css';
import '../../css/x/xx2xrjbho.css';
import '../../css/t/t0_feqm0o.css';
import '../../css/c/cw_7i4g8i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sy4khbbks"/><path class="l0fyihidx wm-shine"/><path class="wm-k xx2xrjbho"/><path class="t0_feqm0o wm-a"/><path class="cw_7i4g8i wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:send"} {...others} />);
}

export default Component;
