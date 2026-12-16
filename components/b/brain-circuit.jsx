import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m_n5q72bc.css';
import '../../css/z/zm-yfwyrj.css';
import '../../css/i/if2ekvo6o.css';
import '../../css/a/aielin1js.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="m_n5q72bc"/><path class="wm-shine zm-yfwyrj"/><path class="if2ekvo6o wm-k"/><path class="aielin1js wm-a"/><path class="v3bzhxbbh wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:brain-circuit"} {...others} />);
}

export default Component;
