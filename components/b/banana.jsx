import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u9a5labme.css';
import '../../css/w/wqstm9bzi.css';
import '../../css/j/jhie_acla.css';
import '../../css/w/w3732m2nq.css';
import '../../css/a/aj2zb1ivw.css';
import '../../css/b/bel_5c4jw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="u9a5labme"/><path class="wqstm9bzi"/><path class="jhie_acla wm-k"/><path class="w3732m2nq wm-a"/><path class="aj2zb1ivw"/><path class="bel_5c4jw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:banana"} {...others} />);
}

export default Component;
