import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oyx_9jtno.css';
import '../../css/z/z-pepk-xp.css';
import '../../css/t/tekv4ksdm.css';
import '../../css/u/ut86d41ql.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="oyx_9jtno"/><path class="wm-shine z-pepk-xp"/><path class="tekv4ksdm wm-k"/><path class="ut86d41ql wm-a"/><path class="s0uyn-7lz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:package"} {...others} />);
}

export default Component;
