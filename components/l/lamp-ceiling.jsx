import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/g_f_ydb5k.css';
import '../../css/z/zog1bcqil.css';
import '../../css/l/l67b5_byq.css';
import '../../css/i/ih0dzub6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="g_f_ydb5k wm-shadow"/><path class="wm-shadow zog1bcqil"/><path class="l67b5_byq"/><path class="ih0dzub6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:lamp-ceiling"} {...others} />);
}

export default Component;
