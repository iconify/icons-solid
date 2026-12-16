import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v0dlvtb_a.css';
import '../../css/b/b097z9boh.css';
import '../../css/c/cm-i9_b0b.css';
import '../../css/d/djly9ac2z.css';
import '../../css/s/s1vtn9bnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="v0dlvtb_a"/><path class="b097z9boh wm-shine"/><path class="cm-i9_b0b wm-k"/><path class="djly9ac2z wm-a"/><path class="s1vtn9bnk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pizza"} {...others} />);
}

export default Component;
